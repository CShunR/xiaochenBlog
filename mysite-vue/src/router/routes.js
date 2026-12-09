import NotFound from "@/views/NotFound.vue";     //404页面
//import(/*webpackChunkName*/"@/views/Home")是路由懒加载，主要分包提升效率
import "nprogress/nprogress.css";      //nprogress是一个进度条插件
import {start, done, configure} from "nprogress";

//插件可以做一些配置configure为加载进度条的速度
configure({
  trickleSpeed: 20,
  showSpinner: false
})

//因为页面打开太快了需要慢一点，才能看到 进度条 效果
// function delay(duration){
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       resolve()
//     }, duration)
//   })
// }


function getPageComponent(pageComponent){
  return async () => {
    start()
    // if(process.env.NODE_ENV === "development"){
    //   await delay(2000);
    // }
    const comp = await pageComponent();
    done()
    return comp
  }
}



export default [
  { 
    name: "Home", 
    path: "/", 
    // 注释必须写成 /* webpackChunkName: "xxx" */ 才会生效，只写 /*webpackChunkName*/ 是无效注释
    component: getPageComponent( () => import(/* webpackChunkName: "home" */ "@/views/Home") ),
    meta: {title: "首页"}
  },
  { 
    name: "About", 
    path: "/about", 
    component: getPageComponent( () => import(/* webpackChunkName: "about" */ "@/views/About") ),
    meta: {title: "关于"}},
  { 
    name: "Blog", 
    path: "/article", 
    component: getPageComponent( () => import(/* webpackChunkName: "blog" */ "@/views/Blog") ),
    meta: {title: "文章"}},
  { 
    name: "CategoryBlog", 
    path: "/article/cate/:categoryId", 
    component: getPageComponent( () => import(/* webpackChunkName: "blog" */ "@/views/Blog") ),
    meta: {title: "文章"}},
  { 
    name: "BlogDetail", 
    path: "/article/:id", 
    component: getPageComponent( () => import(/* webpackChunkName: "blog-detail" */ "@/views/Blog/Detail") ), 
    meta: {title: "文章详情"}},
  { 
    name: "Project", 
    path: "/project", 
    component: getPageComponent( () => import(/* webpackChunkName: "project" */ "@/views/Project") ),
    meta: {title: "项目&效果"}},
  { 
    name: "Message", 
    path: "/message", 
    component: getPageComponent( () => import(/* webpackChunkName: "message" */ "@/views/Message") ),
    meta: {title: "留言板"}
  },
  {
    name: "NotFound",
    path: "*",
    component: NotFound
  }
];
