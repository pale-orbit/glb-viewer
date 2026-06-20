/**
 * GLB Viewer Express Backend
 * - 提供前端构建产物的静态托管服务
 * - 提供健康检查接口
 */

import express, {
  type Request,
  type Response,
  type NextFunction,
} from 'express';
import cors from 'cors';
import path from 'path';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();

const startTime = Date.now();

const app: express.Application = express();

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

app.get('/health', (_req: Request, res: Response) => {
  const uptime = Math.floor((Date.now() - startTime) / 1000);
  res.status(200).json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime,
  });
});

const distDir = path.resolve(__dirname, '..', 'dist');

if (fs.existsSync(distDir)) {
  app.use(
    express.static(distDir, {
      maxAge: '1h',
      setHeaders: (res, filePath) => {
        if (filePath.endsWith('.html')) {
          res.setHeader('Cache-Control', 'no-cache');
        }
      },
    })
  );

  app.get('*', (_req: Request, res: Response) => {
    const indexPath = path.join(distDir, 'index.html');
    if (fs.existsSync(indexPath)) {
      res.sendFile(indexPath);
    } else {
      res.status(404).json({
        success: false,
        error: 'Frontend not built. Run `npm run build` first.',
      });
    }
  });
} else {
  app.get('/', (_req: Request, res: Response) => {
    res.status(200).json({
      message: 'GLB Viewer API Server',
      buildHint: 'Run `npm run build` to generate frontend assets.',
      health: '/health',
    });
  });
}

app.use((error: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error('[Server Error]', error);
  res.status(500).json({
    success: false,
    error: 'Server internal error',
  });
});

export default app;
