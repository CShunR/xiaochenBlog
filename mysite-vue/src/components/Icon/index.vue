<template>
  <i class="iconfont icon-container" :class="fontClass"></i>
</template>

<script>
const classMap = {
  home: "icon-shouye",
  success: "icon-zhengque",
  error: "icon-cuowutishitianchong",
  close: "icon-guanbi",
  warn: "icon-jinggao",
  info: "icon-xinxi",
  gender: "icon-xingbienan",
  work: "icon-gongzuo",
  years: "icon-gongzuo",
  phone: "icon-dianhua",
  blog: "icon-blog",
  code: "icon-code",
  about: "icon-about",
  weixin: "icon-weixin",
  mail: "icon-youxiang",
  github: "icon-github-fill",
  qq: "icon-QQ",
  arrowUp: "icon-xiangshang",
  arrowDown: "icon-xiangxia",
  empty: "icon-empty",
  chat: "icon-liuyan",
  edu: "icon-jiaoyu",
};
export const types = Object.keys(classMap);
export default {
  props: {
    type: {
      type: String,
      required: true,
    },
  },
  computed: {
    // 图标类样式
    fontClass() {
      return classMap[this.type];
    },
  },
};
</script>

<style scoped>
@import "//at.alicdn.com/t/c/font_5204009_nc96x4cmx5d.css";
.iconfont {
  color: inherit;
  font-size: inherit;
}
</style>
