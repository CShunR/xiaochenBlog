import Vuex, { Store } from "vuex";
import Vue from "vue";
import banner from "./banner";
import setting from "./setting";
import about from "./about";
import project from "./project";
// 无条件注册：生产环境走 CDN 时 window.Vuex 已存在，若加 if 判断会跳过 install，
// 导致所有组件 this.$store 为 undefined。Vue.use 内部会去重。
Vue.use(Vuex);

export default new Store({
  modules: {
    banner,
    setting,
    about,
    project,
  },
  strict: true,
});

