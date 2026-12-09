import Mock from "mockjs";

// 简历/关于页数据（前端先 mock，后续由后端 /api/about 下发，字段保持一致）
Mock.mock("/api/about", "get", {
  code: 0,
  msg: "",
  data: {
    // 基础信息
    name: "陈舜瑞",
    gender: "男",
    age: "28岁",
    years: "半年经验",
    phone: "135 6618 7046",
    email: "1073639976@qq.com",
    qq: "1073639976",
    wechat: "Echo",
    avatar: "", // 头像地址；后端下发图片 URL，为空时用姓名首字占位

    // 技术栈：label 小标题 + desc 描述
    skills: [
      {
        label: "框架方面",
        desc: "精通 Vue2/3，理解框架核心原理以及差异，对周边生态（Vue Router、Pinia、ElementUI）有一定的使用心得和体会。",
      },
      {
        label: "工程化方面",
        desc: "熟练掌握 Webpack、Vite 等前端工程化工具，了解不同工具的核心原理以及差异，针对每种工具能实现自定义构建流程和打包优化。",
      },
      {
        label: "C端开发经验",
        desc: "熟练使用 uniapp 跨端框架，或使用原生语法独立开发微信小程序；熟悉 Electron，能够运用 Electron 制作桌面应用。",
      },
      {
        label: "性能优化",
        desc: "掌握前端常见性能优化手段，包括代码分割、懒加载、资源优化等技术，显著降低 FCP 和 LCP 时间，提升用户交互体验。",
      },
      {
        label: "后端能力",
        desc: "了解 Node.js 以及 Express 框架，能够设计并实现 RESTful 风格的 API，做到前后端分离。",
      },
      {
        label: "数据库方面",
        desc: "熟悉 MySQL、MongoDB 数据库的基本使用，能够设计简单的数据库模型，完成数据的 CRUD 操作，了解常见设计模式。",
      },
      {
        label: "编码能力",
        desc: "拥有扎实的 HTML、CSS、JS 基础，针对部分前端核心知识有深入研究。",
      },
    ],

    // 工作经历
    experiences: [
      {
        period: "2025.08 - 2026.11",
        company: "杭州莱房网络科技有限公司",
        role: "前端开发工程师（实习）",
        bullets: [
          "参与现有项目的代码重构，优化前端代码结构和性能。",
          "负责现有项目的日常维护，修复 bug 并进行功能优化。",
          "协助其他成员解决重构过程中的技术难题。",
        ],
      },
    ],

    // 项目经验
    projects: [
      {
        title: "独立开发个人博客",
        subtitle: "个人博客前台站点 ｜ 个人项目 ｜ Vue2 + vue-router + Vuex + Axios + Mock.js",
        bullets: [
          "基于 vue-cli4 搭建单页应用，用「固定侧边栏 + 主内容区 + 可变右侧栏」三段式布局，1 套 Layout 组件承载 5 个业务页面，封装 14 个通用组件；",
          "自研 v-loading（data-role 标记实现幂等插拔）与 v-lazy（getBoundingClientRect + 事件总线 + 防抖，unbind 出队防泄漏）两个自定义指令；",
          "设计 mainScroll / setMainScroll 事件总线 + mixin 方案，解耦「回到顶部、图片懒加载、文章目录高亮」三类订阅者，避免跨组件直接操作 DOM；",
          "分页与分类改由路由驱动（query 存页码、params 存分类），URL 可分享可刷新；fetchData mixin 统一 loading、异常兜底与默认值，覆盖 5 个页面；",
          "axios 实例 + 响应拦截器统一拆壳与全局错误提示，11 个接口模块；生产环境 CDN externals + --modern 双包 + 路由级代码分割。",
        ],
        link: "http://47.99.170.183/",
      },
    ],

    // 自我评价
    selfEvaluation:
      "专注前端开发领域，注重技术原理与项目实践结合，深入研读《Vue.js 设计与实现》等专业书籍，吃透 Vue 生态核心逻辑；新技术适配能力强，可快速完成技术调研、验证与业务落地，能够在一周内掌握并应用新技术支撑项目需求，持续探索技术提效方案。",

    // 教育背景
    education: [
      {
        school: "杭州机电职业技术大学",
        degree: "计算机应用（大专）",
      },
    ],
  },
});
