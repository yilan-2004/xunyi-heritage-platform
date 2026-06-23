# 寻遗 — 非遗文化展示平台

一个面向非物质文化遗产的展示与探索平台，用户可以浏览非遗项目、查看传承人信息、通过地图了解地域分布，感受传统文化的魅力。

## 技术栈

Vue 3.5 · Vite 8 · Element Plus 2.14 · Pinia 3 · Vue Router 4.6 · ECharts 6 · Swiper 12 · SCSS

## 项目结构

```
xunyi-platform/
├── public/
│   └── images/              # 非遗图片资源（banner、heritage、activities、inheritors）
├── src/
│   ├── assets/styles/       # 全局样式、变量、动画、重置
│   ├── components/          # 通用组件
│   │   ├── ActivityCard.vue
│   │   ├── AppFooter.vue
│   │   ├── AppHeader.vue
│   │   ├── BackToTop.vue
│   │   ├── EmptyState.vue
│   │   ├── HeritageCard.vue
│   │   ├── PersonCard.vue
│   │   └── SectionTitle.vue
│   ├── data/                # 静态数据（非遗项目、传承人、活动、分类、地区）
│   ├── views/               # 页面视图
│   │   ├── HomeView.vue         # 首页（轮播 + 精选内容）
│   │   ├── HeritageView.vue     # 非遗宝库（列表展示）
│   │   ├── HeritageDetailView.vue # 非遗详情
│   │   ├── HeritageMapView.vue  # 非遗地图（地域分布）
│   │   ├── InheritanceView.vue  # 匠心传承（传承人故事）
│   │   └── NotFoundView.vue     # 404 页面
│   ├── router/index.js      # Hash 模式路由
│   ├── stores/favorite.js   # 收藏状态管理
│   ├── utils/               # 工具函数、校验器
│   ├── App.vue
│   └── main.js
├── index.html
├── vite.config.js
└── package.json
```

## 页面功能

| 页面 | 路径 | 说明 |
|------|------|------|
| 首页 | `/home` | 轮播 Banner + 精选非遗项目 + 活动推荐 |
| 非遗宝库 | `/heritage` | 非遗项目列表，支持分类筛选 |
| 非遗详情 | `/heritage/:id` | 单个非遗项目的详细介绍、图片、历史 |
| 非遗地图 | `/map` | 基于地域的非遗项目分布展示 |
| 匠心传承 | `/inheritance` | 传承人介绍与传承故事 |

## 快速开始

```bash
npm install
npm run dev
```

开发服务器运行在 `http://localhost:5173`。

### 构建生产版本

```bash
npm run build
npm run preview
```

## 设计特点

- 响应式布局，适配桌面与移动端
- SCSS 变量系统统一管理配色与间距
- 自定义 CSS 动画增强交互体验
- 静态数据驱动，无需后端即可独立运行
- Hash 路由模式，支持直接部署到静态托管

## License

MIT
