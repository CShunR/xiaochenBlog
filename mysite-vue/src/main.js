// 本地 mock 已全部关闭，数据统一由后端 /api 提供（mock 目录保留备用，不再引入）
import Vue from 'vue';

import store from "./store";
//全局网页设置一开始就要加载出来
store.dispatch("setting/fetchSetting");
import App from './App.vue';
import './styles/global.less';
import router from "./router/index.js";
//导入已经卸载Vue原型上的事件总线，
import "./eventBus.js";


//在Vue原型上挂载方法
import showMessage from './utils/showMessage.js';
Vue.prototype.$showMessage = showMessage;

//注册全局指令
import vLoading  from "@/directives/loading.js";
import vLazy from "@/directives/lazy.js";
Vue.directive('loading', vLoading);
Vue.directive('lazy', vLazy);



new Vue({
  store,
  router,
  render: h => h(App),
}).$mount('#app')


// 测试一些接口
// import * as blogApi from "./api/blog.js";

// blogApi.getBlog("sfdadfjk").then(re=> {
//   console.log(re)
// })


// blogApi.postComment({
//   nickname:"chen",
//   content: "zuishuai ",
//   blogId: "5"
// }).then(r=> {
//   console.log(r)
// })

//获取评论
// blogApi.getComments("1234564").then(r=> {
//   console.log(r)
// })