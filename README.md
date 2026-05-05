# QuillCraft

温暖质感的创意写作平台，为创作者打造沉浸式的写作环境。

## 功能特性

- **写作编辑器** — Markdown 编辑、实时预览、聚焦模式、1.5 秒自动保存
- **作品管理** — 文件夹树组织、标签系统、版本历史
- **灵感收集** — 便签墙、素材库、随机配色
- **导出功能** — Markdown / HTML 导出

## 技术栈

| 层级 | 技术 |
|------|------|
| 前端 | React 19 + TypeScript + Vite + Tailwind CSS v4 |
| 后端 | Node.js + Express + better-sqlite3 |
| 图标 | Lucide React |
| 路由 | React Router v7 |

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器（前端 + 后端）
npm run dev

# 构建生产版本
npm run build
```

前端运行在 `http://localhost:5173`，后端 API 运行在 `http://localhost:3001`。

## 项目结构

```
quillcraft/
├── server/                  # 后端服务
│   ├── index.ts             # Express 入口
│   ├── database.ts          # SQLite 数据库初始化
│   └── routes/              # API 路由
│       ├── documents.ts     # 文档 CRUD
│       ├── folders.ts       # 文件夹 CRUD
│       ├── notes.ts         # 灵感笔记 CRUD
│       ├── tags.ts          # 标签管理
│       ├── versions.ts      # 版本历史
│       └── export.ts        # 导出功能
├── src/                     # 前端应用
│   ├── api/                 # API 客户端
│   ├── components/          # UI 组件
│   │   ├── common/          # 通用组件
│   │   ├── documents/       # 文档组件
│   │   ├── editor/          # 编辑器组件
│   │   ├── folders/         # 文件夹组件
│   │   ├── layout/          # 布局组件
│   │   ├── notes/           # 灵感笔记组件
│   │   ├── tags/            # 标签组件
│   │   └── versions/        # 版本历史组件
│   ├── hooks/               # 自定义 Hooks
│   ├── pages/               # 页面组件
│   └── types/               # TypeScript 类型定义
└── package.json
```

## API 路由

| 方法 | 路径 | 说明 |
|------|------|------|
| GET/POST | /api/documents | 文档列表 / 创建文档 |
| GET/PUT/DELETE | /api/documents/:id | 文档详情 / 更新 / 删除 |
| GET/POST | /api/folders | 文件夹列表 / 创建文件夹 |
| GET/PUT/DELETE | /api/folders/:id | 文件夹详情 / 更新 / 删除 |
| GET/POST | /api/notes | 笔记列表 / 创建笔记 |
| GET/PUT/DELETE | /api/notes/:id | 笔记详情 / 更新 / 删除 |
| GET/POST | /api/tags | 标签列表 / 创建标签 |
| DELETE | /api/tags/:id | 删除标签 |
| GET | /api/versions/document/:documentId | 文档版本列表 |
| GET | /api/versions/:id | 版本详情 |
| POST | /api/versions/:id/restore | 恢复到指定版本 |
| GET | /api/export/:id/markdown | 导出 Markdown |
| GET | /api/export/:id/html | 导出 HTML |

## 设计理念

QuillCraft 采用温暖质感的 UI 设计风格，以米色、暖灰、棕褐为主色调，搭配 Noto Serif SC 衬线字体，营造如同纸质笔记本般的沉浸式写作体验。界面克制、留白充分，让创作者专注于内容本身。
