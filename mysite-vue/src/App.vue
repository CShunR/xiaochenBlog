<template>
  <div class="app-container">
    <Layout>
      <template #left>
        <div class="aside">
          <SiteAside />
        </div>
      </template>
      <template #default>
        <div class="main">
          <router-view></router-view>
        </div>
      </template>
<!-- 
        <template #right>
            <div class="right">右边框区域,宽度适应内容，溢出隐藏</div>
        </template> -->

    </Layout>
    <ToTop />
  </div>
</template>

<script>
import Layout from "@/components/Layout";
import SiteAside from "@/components/SiteAside";
import ToTop from "@/components/ToTop";
export default {
  components: {
    Layout,
    SiteAside,
    ToTop
  },
};
</script>

<style lang="less" scoped>
@import "~@/styles/mixin.less";
.app-container {
  .self-fill(fixed);
}
.aside {
  width: 250px;
  height: 100%;
}
.main{
    height: 100%;
    width: 100%;
}
.right{
    height: 100%;
    width: 100%;
}
</style>