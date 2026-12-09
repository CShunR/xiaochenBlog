import Vue from "vue";

import VueRouter from "vue-router";
import routes from "./routes.js";
import store from "../store";

import {titleController} from "@/utils";

// 无条件注册插件：生产环境走 CDN(externals) 时 window.VueRouter 已存在，
// 加 if 判断会跳过 install，导致 router-view / router-link 未注册。
// Vue.use 内部会去重，重复调用无害。
Vue.use(VueRouter);   //使用路由插件



const router = new VueRouter({
  routes,     //路由匹配规则
  mode:"history"
});

//有beforeEach和afterEach。afterEach是跳转到页面之后，没有next
router.afterEach((to, from) => {
  if(to.meta.title){
    titleController.setRouteTitle(to.meta.title)
  }
})

export default router