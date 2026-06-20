# GLB Viewer · 3D 模型 Web 查看器

一款基于 WebGL (Three.js + React) 的专业级 GLB / GLTF 3D 模型在线查看器。无需安装任何软件，打开浏览器即可拖拽加载本地 `.glb` / `.gltf` 模型，并提供丰富的交互操作与外观定制能力。

## ✨ 核心功能

### 📂 模型加载
- **文件选择器**：点击按钮从本地选择 `.glb` 或 `.gltf` 模型
- **拖拽加载**：直接将文件拖拽到页面任意位置，带霓虹色加载提示
- **多模型切换**：支持随时更换模型，自动释放旧模型占用的 GPU 内存
- **加载进度**：实时显示百分比进度条与加载动画

### 🎯 交互操作
- **左键拖拽**：360° 旋转视角（带阻尼平滑效果）
- **滚轮缩放**：无级放大 / 缩小（自动根据模型尺寸设置缩放范围）
- **右键平移**：屏幕空间自由平移
- **自动旋转**：空闲时模型自动缓慢自转
- **重置视角 / 自适应**：一键让模型完整居中并适配当前画布

### 💡 光照与渲染
- **环境光强度调节**：0 – 2.0，模拟天空/地面散射光
- **方向光强度调节**：0 – 3.0，主光源（支持阴影投射）
- **光照预设**：快速切换「弱光 / 标准 / 明亮」
- **ACES 电影级色调映射** + **sRGB 颜色空间**：颜色准确不失真

### 🎨 外观控制
- **背景颜色**：20 种预设色板 + 自定义拾色器，4 种场景主题
- **线框模式**：一键切换整个模型为线框渲染（Wireframe）
- **材质颜色覆盖**：给整个模型临时统一上色，可一键清除恢复原色

### 🔧 辅助显示
- **坐标轴辅助线**：红=X，绿=Y，蓝=Z（长度 3 单位）
- **地面网格**：无限网格 + 距离衰减，每 5 格加粗分割线
  - 模型底部自动对齐到 y=0 平面，网格始终位于模型下方

## 🏗️ 技术架构

| 层级 | 技术选型 | 版本 | 说明 |
|------|---------|------|------|
| **前端框架** | React | 18.x | 函数式 + Hooks |
| **语言** | TypeScript | 5.x | 严格类型检查 |
| **构建工具** | Vite | 6.x | 极速 HMR + 打包 |
| **样式** | TailwindCSS | 3.x | 原子化 CSS + 自定义主题 |
| **3D 核心** | Three.js | 0.160 | WebGL 渲染引擎 |
| **3D React 绑定** | @react-three/fiber | 8.x | 声明式 Three.js |
| **3D 工具集** | @react-three/drei | 9.x | OrbitControls / Grid / Html 等 |
| **状态管理** | Zustand | 5.x | 轻量、无 Provider 状态方案 |
| **图标** | Lucide React | 0.x | 极简线性 SVG 图标 |
| **字体** | Google Fonts | - | Space Grotesk（标题）+ Inter（正文） |
| **后端** | Node.js + Express | 4.x | 静态资源托管 + 健康检查 |

## 🚀 快速开始

### 环境要求
- Node.js ≥ **18.17.0**（推荐 20.x / 22.x LTS）
- npm ≥ 9.x 或 pnpm ≥ 8.x
- 现代浏览器（Chrome / Edge / Firefox / Safari，需支持 WebGL2）

### 安装依赖

```bash
npm install
```

### 本地开发

```bash
# 同时启动前端 (Vite, :5173) + 后端 (Express, :3001)
npm run dev
```

也可以分别启动：

```bash
# 仅前端开发（推荐日常使用）
npm run client:dev
# 访问 http://localhost:5173

# 仅后端开发
npm run server:dev
# 访问 http://localhost:3001
```

### 类型检查 & 构建

```bash
# TypeScript 类型检查（无输出模式）
npm run check

# 生产构建（类型检查 + Vite 打包）
npm run build
# 产物输出到 dist/

# 本地预览生产构建
npm run preview
```

## 📖 使用指南

### 1. 加载模型

页面打开后，通过以下任一方式加载 GLB 模型：

- 点击右侧「控制面板 → 模型文件 → 选择 GLB 模型」
- 点击顶部工具栏的「加载模型」按钮
- 将 `.glb` 或 `.gltf` 文件直接拖拽到页面任意位置（页面会出现霓虹色拖拽提示）

模型加载完成后会自动：
1. 底部对齐到 y=0 地面平面
2. X / Z 方向居中
3. 相机自动调整视角，让模型完整可见

### 2. 交互操作

| 操作 | 效果 |
|------|------|
| **按住鼠标左键 + 拖动** | 围绕模型旋转视角 |
| **鼠标滚轮** | 放大 / 缩小视图 |
| **按住鼠标右键 + 拖动** | 平移视图 |
| **触控板双指捏合** | 缩放（macOS） |
| **触控板双指拖动** | 平移（macOS） |

### 3. 控制面板说明

桌面端（≥ 1280px）右侧常驻 340px 控制面板；移动端可通过右上角设置图标展开。

| 分组 | 功能项 | 说明 |
|------|--------|------|
| **模型文件** | 选择 / 更换 / 移除 | 管理当前模型 |
| **视角控制** | 自适应 / 重置视角 | 重新计算相机视角 |
| | 自动旋转开关 | 模型空闲时缓慢自转 |
| | 鼠标交互提示 | 三种操作的图示说明 |
| **光照设置** | 环境光强度 | 半球光，0 – 2.0 |
| | 方向光强度 | 主光源，0 – 3.0 |
| | 光照预设 | 弱光 / 标准 / 明亮 |
| **外观渲染** | 背景颜色 | 色板 + 自定义拾色 |
| | 线框模式 | 切换线框渲染 |
| | 材质颜色覆盖 | 给整个模型统一上色，可清除 |
| | 背景主题预设 | 深空 / 午夜 / 森林 / 暖色 |
| **辅助显示** | 坐标轴辅助线 | 红X / 绿Y / 蓝Z |
| | 地面网格 | 无限网格 + 距离衰减 |
| | 快速全选 / 全不选 | 一键开启 / 关闭 |

## 📁 目录结构

```
glb-viewer/
├── api/                          # Express 后端
│   ├── routes/                   # API 路由（可扩展）
│   ├── app.ts                    # Express App 初始化 + 静态托管
│   ├── index.ts                  # Vercel Serverless 入口
│   └── server.ts                 # 本地开发 server 入口（nodemon）
│
├── public/                       # 静态资源（不经构建处理）
│   └── favicon.svg
│
├── src/                          # 前端源码
│   ├── components/
│   │   ├── ControlPanel/         # 右侧控制面板
│   │   │   ├── index.tsx         # 面板容器 + 响应式抽屉
│   │   │   ├── FileSection.tsx   # 模型文件加载
│   │   │   ├── ViewSection.tsx   # 视角控制
│   │   │   ├── LightingSection.tsx # 光照设置
│   │   │   ├── AppearanceSection.tsx # 外观渲染
│   │   │   └── HelpersSection.tsx    # 辅助显示
│   │   ├── ui/                   # 基础 UI 组件（无业务）
│   │   │   ├── Slider.tsx        # 数值滑块
│   │   │   ├── Switch.tsx        # 开关切换
│   │   │   └── ColorPicker.tsx   # 颜色选择器 + 预设色板
│   │   ├── ViewerCanvas.tsx      # 3D 画布 + R3F 场景核心
│   │   ├── DropZone.tsx          # 全局拖拽处理器 Hook
│   │   └── TopBar.tsx            # 顶部工具栏
│   ├── hooks/
│   │   └── useModelLoader.ts     # GLTFLoader 封装 + 进度回调
│   ├── store/
│   │   └── viewerStore.ts        # Zustand 全局状态
│   ├── pages/
│   │   └── Home.tsx              # 主页面（组装 Canvas + Panel）
│   ├── lib/
│   │   └── utils.ts              # 通用工具 (cn)
│   ├── App.tsx                   # 路由入口
│   ├── main.tsx                  # React 挂载点
│   ├── index.css                 # 全局样式 + Tailwind 自定义组件
│   └── vite-env.d.ts
│
├── dist/                         # 构建产物（npm run build 后生成）
├── .trae/documents/              # PRD 与技术架构文档
├── index.html                    # HTML 入口
├── vite.config.ts                # Vite 配置（含 /api 代理）
├── tailwind.config.js            # Tailwind 主题（色板 / 动画 / 阴影）
├── tsconfig.json                 # TS 配置（含路径别名 @ → src）
├── nodemon.json                  # 后端 watch 配置
├── package.json
└── vercel.json                   # Vercel 部署配置
```

## 🧩 架构说明

### 数据流

```
用户操作 (UI)
   │
   ├── 加载文件 → URL.createObjectURL() → viewerStore.setModel()
   │       │
   │       └── useModelLoader Hook ← GLTFLoader 解析 → loadedModel.scene
   │                                       │
   │                                       └── 模型居中 + 底部对齐 y=0
   │
   └── 调整参数 (滑块/开关/拾色器) → viewerStore.setState()
                                              │
                                              ▼
                ViewerCanvas (R3F) 订阅对应状态 → re-render
                     │
                     ├── 光照 → hemisphereLight / directionalLight
                     ├── 背景 → <color attach="background" />
                     ├── 网格 → <Grid />
                     ├── 坐标轴 → <axesHelper />
                     └── 模型材质 → ModelContent useEffect 遍历材质
```

### 模型坐标对齐策略

为了保证地面网格正确位于模型下方，加载完成后进行以下变换：

```typescript
// 1. 计算原始包围盒
const box = new THREE.Box3().setFromObject(gltf.scene);

// 2. X / Z 方向：中心对齐原点
gltf.scene.position.x = -center.x;
gltf.scene.position.z = -center.z;

// 3. Y 方向：底部（min.y）对齐到 y=0 地面平面
gltf.scene.position.y = -box.min.y;

// 4. 相机 target 设为 (XZ中心, 高度/2, XZ中心)，确保地面在视野内
```

## 🌐 部署

### 方式一：Express 自托管（全栈）

```bash
# 1. 生产构建
npm run build

# 2. 启动后端（自动托管 dist/）
node --import tsx api/server.ts
# 或使用 pm2 / systemd 守护进程
```

### 方式二：Vercel（Serverless）

项目已包含 `vercel.json` + `api/index.ts`，直接推送仓库到 Vercel 即可：

```
Root Directory: ./
Build Command: npm run build
Output Directory: dist
Install Command: npm install
```

### 方式三：纯静态（前端单独部署）

`dist/` 目录是纯静态产物，可直接部署到任意静态托管：

- **Nginx**：`root /path/to/dist; try_files $uri /index.html;`
- **Cloudflare Pages / Netlify**：Build Command = `npm run build`，Output = `dist`
- **GitHub Pages**：将 `dist/` 内容推送到 `gh-pages` 分支

## 🔌 API 接口

| 方法 | 路径 | 说明 |
|------|------|------|
| `GET` | `/health` | 健康检查，返回服务运行状态与 uptime |

**健康检查响应示例**：

```json
{
  "status": "ok",
  "timestamp": "2025-06-20T08:00:00.000Z",
  "uptime": 12345
}
```

## 🛠️ 命令速查

| 命令 | 说明 |
|------|------|
| `npm install` | 安装依赖 |
| `npm run dev` | 同时启动前端 + 后端（concurrently） |
| `npm run client:dev` | 仅启动 Vite 前端开发服务器 |
| `npm run server:dev` | 仅启动 Express 后端（nodemon watch） |
| `npm run check` | TypeScript 类型检查 |
| `npm run build` | 生产构建（tsc + vite build） |
| `npm run preview` | 本地预览生产构建 |
| `npm run lint` | ESLint 代码检查 |

## 🎨 主题定制

### 颜色

编辑 `tailwind.config.js` 中的 `theme.extend.colors`：

```javascript
colors: {
  'deep-bg': '#0f172a',       // 主背景
  'deep-surface': '#1e293b',  // 面板背景
  'deep-border': '#334155',   // 边框
  'deep-muted': '#475569',    // 弱文字
  'deep-text': '#94a3b8',     // 次文字
  'neon-cyan': '#22d3ee',     // 强调色（霓虹青）
},
```

### 字体

在 `index.html` 中替换 Google Fonts 链接，然后在 `tailwind.config.js` 中更新 `fontFamily.display` 和 `fontFamily.sans`。

## 🐛 常见问题

**Q：加载大模型（> 50MB）后页面卡顿？**
A：浏览器端加载与渲染受 GPU 限制，建议使用 Draco / Meshopt 压缩过的 GLB。超过 100MB 建议在模型制作阶段优化面数与贴图。

**Q：拖拽文件没反应？**
A：请确认浏览器未拦截文件操作；部分浏览器在 `file://` 协议下对 Blob URL 有限制，建议使用 `npm run client:dev` 通过本地服务器访问。

**Q：模型渲染全黑 / 贴图缺失？**
A：检查 GLB 是否包含 embedded 贴图；或尝试调大「方向光强度」与「环境光强度」。

**Q：地面网格仍在模型中间？**
A：点击「自适应」按钮重新计算；若模型为悬浮结构（如飞机），此为正常表现，可关闭地面网格。

## 📄 文档

- 产品需求文档：`.trae/documents/PRD-GLB模型查看器.md`
- 技术架构文档：`.trae/documents/技术架构-GLB模型查看器.md`

## 📝 License

MIT
