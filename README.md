# 大事件 (Big Event)

基于 **Vue 3** 的内容管理系统前端项目，提供文章分类管理、文章 CRUD、富文本编辑、用户个人中心等功能。

## 技术栈

| 技术 | 版本 | 用途 |
|------|------|------|
| Vue | ^3.5 | 前端框架 (Composition API + `<script setup>`) |
| Vite | ^8.0 | 构建工具 |
| Vue Router | ^4.6 | 客户端路由 |
| Pinia | ^3.0 | 状态管理（持久化插件） |
| Element Plus | ^2.14 | UI 组件库（中文 locale） |
| Axios | ^1.18 | HTTP 请求 |
| VueQuill | ^1.5 | 富文本编辑器 |
| Sass | ^1.101 | CSS 预处理器 |

## 项目结构

```
big-event/
├── index.html                     # 入口 HTML
├── vite.config.js                 # Vite 配置（代理、别名）
├── jsconfig.json                  # 路径别名配置
├── package.json
└── src/
    ├── main.js                    # 应用入口（注册插件、挂载）
    ├── App.vue                    # 根组件
    ├── api/                       # API 服务层
    │   ├── article.js             #   文章 & 分类接口
    │   └── user.js                #   用户接口
    ├── assets/                    # 静态资源（图片、SCSS）
    │   └── main.scss              #   全局样式
    ├── components/                # 公共组件（预留）
    ├── router/
    │   └── index.js               # 路由配置 & 导航守卫
    ├── stores/                    # Pinia 状态管理
    │   ├── token.js               #   登录令牌（持久化）
    │   └── userInfo.js            #   用户信息（持久化）
    ├── utils/
    │   └── request.js             # Axios 实例（拦截器）
    └── views/                     # 页面组件
        ├── login.vue              #   登录页
        ├── layout.vue             #   布局框架（侧边栏 + 顶栏）
        ├── article/
        │   ├── ArticleCategory.vue #   文章分类管理
        │   ├── ArticleManage.vue   #   文章管理（列表 + 富文本编辑）
        │   └── ArticleDetail.vue   #   文章详情页
        └── user/
            ├── UserInfo.vue        #   基本资料
            ├── UserAvatar.vue      #   更换头像
            └── UserResetPassword.vue # 重置密码
```

## 功能概览

- **文章分类管理** — 分类的增删改查
- **文章管理** — 文章的发布/草稿、搜索筛选、分页列表、富文本编辑、封面上传
- **文章详情** — 按 ID 查看文章完整信息及正文
- **个人中心** — 修改基本资料、上传头像、重置密码
- **登录认证** — JWT 令牌 + Pinia 持久化 + 路由守卫

## 快速开始

### 环境要求

- **Node.js** `^22.18.0` 或 `>= 24.12.0`
- 后端 API 服务运行在 `http://localhost:8080`

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

默认运行在 `http://localhost:5173`，API 请求通过 Vite 代理转发至后端。

### 构建生产版本

```bash
npm run build
```

产物输出到 `dist/` 目录。

### 预览生产构建

```bash
npm run preview
```

## 开发说明

### API 代理

开发环境下 `/api` 开头的请求会被 Vite 代理到 `http://localhost:8080`，并自动去除 `/api` 前缀。配置见 [vite.config.js](vite.config.js)。

### 请求封装

所有 API 调用通过 [src/utils/request.js](src/utils/request.js) 中的 Axios 实例进行，该实例包含：

- **请求拦截器** — 自动附加 `Authorization` 令牌
- **响应拦截器** — 统一处理 `code` 字段，非 `0` 自动弹窗报错，`401` 自动跳转登录页

### 添加新页面

1. 在 `src/api/` 中添加服务函数
2. 在 `src/views/` 中创建页面组件
3. 在 `src/router/index.js` 中注册路由（需登录的页面放在 `Layout` 的 `children` 中）

### 路径别名

`@` 映射到 `src/` 目录，可在 import 中使用 `@/api/article.js` 等写法。

## License

Private — 内部项目。
