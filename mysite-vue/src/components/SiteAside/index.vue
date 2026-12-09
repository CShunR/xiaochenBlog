<template>
  <div class="site-aside-container">
    <Avatar :url="data.avatar" v-if="data"></Avatar>
    <Menu></Menu>
    <Contact v-if="data"></Contact>
    <p class="foot" v-if="data">{{data.icp}}</p>
  </div>
</template>

<script>
import Avatar from "@/components/Avatar";
import Menu from "./Menu/";
import Contact from "./Contact/";
import { mapState } from "vuex";
export default {
    components: {
        Menu,
        Contact,
        Avatar
    },
    computed: {
        ...mapState("setting", ["data"])
    }
}
</script>

<style lang="less" scoped>
@import "~@/styles/var.less";
.site-aside-container{
    width: 100%;
    height: 100%;
    background: @dark;
    box-sizing: border-box;
    padding: 20px 0;
    // overflow-y: scroll;
    overflow: hidden;
}
.avatar-container{
    margin: 0 auto;
}
.foot{
    text-align: center;
    font-size: 14px;
}

</style>