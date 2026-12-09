# my-site

一个 Vue2 + vue-cli4 的个人博客前台站点：左侧固定侧边栏 + 右侧主内容区的三段式布局，包含首页轮播、文章列表与分类、文章详情（Markdown 渲染 + 目录锚点联动）、项目展示、留言板等页面。

## 技术栈

- Vue 2.6 / vue-router 3（history 模式）/ Vuex 3（namespaced 模块）
- axios（统一实例 + 响应拦截器）
- Less（变量 + 混入）
- Mock.js（依赖保留但**已注销**：`main.js` 不再引入 `src/mock`，全部数据走后端 `/api`）、highlight.js（代码高亮）、nprogress（路由进度条）
- 构建：@vue/cli-service 4.5，生产环境 CDN externals + `--modern` 双包

## Project setup

```bash
npm install
```

### Compiles and hot-reloads for development

```bash
npm run serve
```

### Compiles and minifies for production

```bash
npm run build
```

## 数据来源

- **统一接后端**：后端跑在 `http://localhost:7001`，`vue.config.js` 已配置代理：`/api` → `localhost:7001`，`/static` → `127.0.0.1:7001`；前端开发端口 8081。
- **Mock 已关闭**：`src/mock/` 目录保留作备用，但 `main.js` 不再引入，不会拦截 `/api/*`。如需临时恢复假数据，在 `main.js` 重新引入该目录即可。

## 目录约定

```
src/
├── api/        # 接口层，共用一个 axios 实例（request.js）
├── assets/     # 静态图片
├── components/# 通用组件（Avatar / Icon / Pager / Empty / ImageLoader / Layout / Loading / MessageArea / SiteAside / ToTop 等）
├── directives/# 自定义指令 v-loading、v-lazy
├── mixins/     # fetchData（拉数据 + loading + 兜底）、mainScroll（滚动通信）
├── mock/       # Mock.js 假数据（保留备用，默认不引入）
├── router/     # 路由表 + 实例（懒加载、进度条、标题）
├── store/      # Vuex 模块（banner / setting / about / project）
├── styles/     # Less 变量、混入、全局样式、markdown 样式
├── utils/      # showMessage / formatDate / debounce / titleController 等
├── views/      # 页面组件
└── eventBus.js # 全局事件总线
```

## 其他说明

- 组件 Props / 事件约定见 `src/组件说明文档.md`。
- 项目结构、数据流、踩坑记录与简历话术见根目录 `博客项目-复习笔记.md`。
- 自定义配置参考 [Configuration Reference](https://cli.vuejs.org/config/)。
