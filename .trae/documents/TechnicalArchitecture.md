# 个人学习经历网站 - 技术架构文档

## 1. 架构设计

纯前端单页应用(SPA),无后端依赖,内容以 Markdown 文件形式存储于代码仓库中,构建时打包为静态资源。

```mermaid
flowchart TD
    A["前端应用层 React 18"] --> B["路由层 React Router v6"]
    B --> C["页面组件"]
    C --> D["内容加载层 import.meta.glob"]
    D --> E["Markdown 文件 src/content/posts/"]
    C --> F["UI 组件库 TailwindCSS + 自定义组件"]
    F --> G["构建工具 Vite"]
    G --> H["静态产物 dist/"]
    H --> I["部署平台"]
    I --> J["Vercel / Netlify / GitHub Pages / Nginx"]
```

## 2. 技术描述

- **前端框架**:React@18 + TypeScript
- **构建工具**:Vite@5(极速热更新,优化构建产物)
- **样式方案**:TailwindCSS@3(原子化 CSS)+ 自定义 CSS 变量(主题色)
- **路由方案**:React Router@6(声明式路由)
- **Markdown 渲染**:react-markdown + remark-gfm(表格/任务列表)+ rehype-highlight(代码高亮)
- **字体方案**:JetBrains Mono(代码)+ Noto Serif SC(中文正文)+ Source Serif 4(英文正文)
- **图标库**:lucide-react(线性图标)
- **初始化工具**:vite-init(`npm create vite@latest`)

## 3. 路由定义

| 路由 | 用途 | 说明 |
|------|------|------|
| `/` | 首页 | 英雄区 + 文章列表 + 标签筛选 |
| `/post/:slug` | 文章详情页 | 基于 slug 加载对应 Markdown 文件 |
| `/about` | 关于我 | 个人详细介绍(可选,首期可合并到首页) |
| `*` | 404 页面 | 友好的未找到页面 |

## 4. 目录结构

```
learning-website/
├── public/                    # 静态资源
│   ├── favicon.svg
│   └── avatar.jpg             # 个人头像
├── src/
│   ├── components/            # 通用组件
│   │   ├── Navbar.tsx         # 顶部导航
│   │   ├── Footer.tsx         # 页脚
│   │   ├── PostCard.tsx       # 文章卡片
│   │   ├── TagFilter.tsx      # 标签筛选
│   │   ├── TableOfContents.tsx # 目录导航
│   │   └── CodeBlock.tsx      # 代码块(带复制按钮)
│   ├── pages/                 # 页面组件
│   │   ├── Home.tsx           # 首页
│   │   ├── PostDetail.tsx     # 文章详情页
│   │   └── NotFound.tsx       # 404 页面
│   ├── content/
│   │   └── posts/             # Markdown 文章存储
│   │       ├── hello-world.md
│   │       └── java-learning.md
│   ├── lib/                   # 工具函数
│   │   ├── posts.ts           # 文章加载与解析
│   │   └── markdown.ts        # Markdown 配置
│   ├── styles/
│   │   ├── index.css          # 全局样式 + Tailwind
│   │   └── prose.css          # 文章正文排版
│   ├── types/
│   │   └── post.ts            # TypeScript 类型定义
│   ├── App.tsx                # 根组件 + 路由配置
│   └── main.tsx               # 应用入口
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## 5. 数据模型

### 5.1 文章数据结构

文章通过 `import.meta.glob` 在构建时批量加载,解析 frontmatter 后形成统一的 TypeScript 对象:

```typescript
// src/types/post.ts
interface Post {
  slug: string;           // URL 标识,取自文件名
  title: string;          // 标题
  date: string;           // 发布日期 YYYY-MM-DD
  tags: string[];         // 标签数组
  summary: string;        // 摘要
  draft: boolean;         // 是否草稿
  content: string;        // Markdown 原文
  readingTime: number;    // 预计阅读时长(分钟)
  wordCount: number;      // 字数
}
```

### 5.2 Frontmatter 解析

使用 `gray-matter` 库解析 Markdown 文件头部 YAML 元数据,示例:

```markdown
---
title: "SpringBoot 学习笔记 - 自动配置原理"
date: 2026-07-20
tags: ["Java", "SpringBoot", "后端"]
summary: "深入理解 SpringBoot 自动配置的实现机制..."
draft: false
---
```

## 6. 核心模块说明

### 6.1 文章加载模块

```typescript
// src/lib/posts.ts 关键逻辑
const postFiles = import.meta.glob('../content/posts/*.md', {
  eager: true,
  as: 'raw',
});
// 构建时收集所有文章,解析 frontmatter,按日期倒序排序
```

### 6.2 目录导航模块

详情页基于 Markdown 渲染后的 H2/H3 标题自动生成 TOC,使用 `IntersectionObserver` 监听滚动位置高亮当前章节。

### 6.3 代码高亮模块

使用 `rehype-highlight`(基于 highlight.js)自动识别代码语言并应用暗色主题高亮,代码块右上角附加复制按钮。

## 7. 部署方案

纯前端静态产物,支持多种部署方式,以下按推荐程度排序:

### 7.1 Vercel 部署(推荐,免费 + 自动 HTTPS)

```bash
# 1. 推送代码到 GitHub
# 2. 登录 https://vercel.com,导入 GitHub 仓库
# 3. 框架预设选择 Vite,构建命令自动识别
# 4. 部署完成后获得 https://your-site.vercel.app 域名
# 5. 可在设置中绑定自定义域名
```

**优点**:零配置、自动 HTTPS、每次 push 自动部署、全球 CDN、免费额度充足

### 7.2 自有服务器 + Nginx 部署

适合你已有的 CentOS 虚拟机或云服务器:

```bash
# 1. 本地构建
npm run build          # 产物在 dist/ 目录

# 2. 上传到服务器
scp -r dist/* user@your-server:/var/www/learning-website/

# 3. Nginx 配置(/etc/nginx/conf.d/learning-website.conf)
```

```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /var/www/learning-website;
    index index.html;

    # SPA 路由回退
    location / {
        try_files $uri $uri/ /index.html;
    }

    # 静态资源缓存
    location ~* \.(js|css|png|jpg|svg|woff2)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # gzip 压缩
    gzip on;
    gzip_types text/css application/javascript text/markdown;
}
```

```bash
# 4. 申请 HTTPS 证书(推荐 certbot)
sudo certbot --nginx -d your-domain.com
# 5. 重载 Nginx
sudo nginx -s reload
```

### 7.3 GitHub Pages 部署

```bash
# 1. 创建 GitHub 仓库,推送代码
# 2. 在 Settings → Pages 中选择 GitHub Actions
# 3. 配置 base 路径(vite.config.ts 中设置 base: '/repo-name/')
# 4. 访问 https://username.github.io/repo-name/
```

## 8. 性能优化

- **构建优化**:Vite 自动进行 Tree-shaking 和代码分割
- **图片优化**:头像等静态资源压缩后放置 `public/` 目录
- **字体优化**:使用 `font-display: swap` 避免文字闪烁
- **路由懒加载**:详情页组件使用 `React.lazy` 动态导入
- **缓存策略**:静态资源文件名带 hash,Nginx 配置长期缓存

## 9. 后续可扩展能力

当前为纯前端方案,未来如需增强可平滑扩展:

- **评论系统**:接入 Giscus(基于 GitHub Discussions)或 Waline
- **搜索功能**:前端纯文本搜索(文章量 < 100 时足够)或接入 Algolia
- **统计分析**:接入 Google Analytics 或 Umami(开源)
- **CMS 后台**:如需在线编辑,可接入 Decap CMS(基于 Git)
- **RSS 订阅**:构建时生成 `rss.xml`
