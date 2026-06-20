## 1. 架构设计

```mermaid
graph TD
    subgraph "浏览器层 (Client)"
        A["React 18 UI 层"] --> B["@react-three/fiber 渲染层"]
        B --> C["Three.js 核心引擎"]
        C --> D["WebGL / WebGL2"]
        A --> E["控制面板组件"]
        A --> F["文件加载组件"]
    end

    subgraph "静态资源服务 (Node.js)"
        G["Express 4 服务器"] --> H["静态文件托管 (dist/)"]
        G --> I["健康检查路由 /health"]
    end

    subgraph "构建工具链"
        J["Vite 构建"] --> K["ES Module 打包"]
        K --> H
    end
```

## 2. 技术说明

- **前端框架**：React@18 + TypeScript
- **构建工具**：Vite@5（极速冷启动 + HMR）
- **样式方案**：TailwindCSS@3 + CSS Modules
- **3D 渲染**：Three.js@0.160 + @react-three/fiber@8 + @react-three/drei@9
- **状态管理**：Zustand@4（轻量无 Provider 的状态方案）
- **图标库**：Lucide React（极简线性 SVG 图标）
- **初始化工具**：`npm create vite@latest`
- **后端**：Express@4（仅提供静态资源服务与健康检查接口）
- **数据库**：无（纯前端加载本地文件，无需持久化）
- **包管理**：npm

## 3. 路由定义

| 路由 | 用途 |
|-----|------|
| `/` | 主查看器页面（3D 画布 + 控制面板） |
| `/health` | 后端健康检查接口（JSON 响应） |

## 4. API 定义（后端）

### 4.1 健康检查

```typescript
// GET /health
interface HealthResponse {
  status: "ok";
  timestamp: string;
  uptime: number; // 秒
}
```

### 4.2 静态资源

```
GET /*  ->  提供 dist/ 目录下的前端构建产物
```

## 5. 服务器架构图（后端）

```mermaid
graph LR
    A["HTTP 请求"] --> B["Express App"]
    B --> C{路径匹配}
    C -->|/health| D["HealthController.getStatus()"]
    C -->|/*| E["express.static('dist/')"]
    D --> F["JSON Response"]
    E --> G["Static File Response"]
```

## 6. 数据模型

本项目为纯前端工具类应用，主要数据为用户本地加载的 GLB 文件内存对象，无需持久化存储。以下为核心状态模型：

### 6.1 查看器状态模型（Zustand Store）

```typescript
interface ViewerState {
  // 模型信息
  modelUrl: string | null;
  modelName: string | null;
  isLoading: boolean;
  loadProgress: number; // 0-100
  error: string | null;

  // 视角与相机
  autoRotate: boolean;
  resetCameraTrigger: number; // 自增触发重置

  // 光照
  ambientIntensity: number;   // 0-2, default 0.6
  directionalIntensity: number; // 0-3, default 1.0

  // 外观
  backgroundColor: string;     // hex, default #0f172a
  wireframe: boolean;          // 线框模式
  materialOverride: string | null; // hex color or null=原色

  // 辅助显示
  showAxes: boolean;           // 坐标轴
  showGrid: boolean;           // 地面网格
}

interface ViewerActions {
  setModel: (url: string, name: string) => void;
  setLoading: (loading: boolean) => void;
  setProgress: (p: number) => void;
  setError: (err: string | null) => void;
  triggerResetCamera: () => void;
  setAmbientIntensity: (v: number) => void;
  setDirectionalIntensity: (v: number) => void;
  setBackgroundColor: (hex: string) => void;
  setWireframe: (on: boolean) => void;
  setMaterialOverride: (hex: string | null) => void;
  setShowAxes: (on: boolean) => void;
  setShowGrid: (on: boolean) => void;
  setAutoRotate: (on: boolean) => void;
}
```

## 7. 前端目录结构

```
src/
├── components/
│   ├── ViewerCanvas.tsx       # R3F 画布组件
│   ├── ControlPanel/          # 右侧控制面板
│   │   ├── index.tsx
│   │   ├── FileSection.tsx
│   │   ├── ViewSection.tsx
│   │   ├── LightingSection.tsx
│   │   ├── AppearanceSection.tsx
│   │   └── HelpersSection.tsx
│   ├── DropZone.tsx           # 拖拽加载遮罩
│   ├── TopBar.tsx             # 顶部工具栏
│   └── ui/                    # 基础 UI 组件（Slider, Switch, ColorPicker, Button）
├── store/
│   └── viewerStore.ts         # Zustand 状态管理
├── hooks/
│   └── useModelLoader.ts      # GLB 加载 Hook
├── App.tsx
├── main.tsx
└── index.css
```
