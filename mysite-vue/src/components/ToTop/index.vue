<template>
  <div class="to-top-container" v-show="show" @click="handleClick">
    Top
  </div>
</template>

<script>
export default {
    data(){
        return{
            show:false
        }
    },
    created(){
        //监听mainScroll事件
        this.$bus.$on("mainScroll", this.handleScroll);
    },
    destroyed(){
        //删除mainScroll事件
        this.$bus.$off("mainScroll", this.handleScroll);
    },
    methods: {
        handleScroll(dom){
            //在main监听额滚动的那个组件，在destroye(注销)时，重新触发事件($emit)无传递dom元素。
            //如果没有dom值，就直接隐藏ToTop组件。
            if(!dom){
                this.show = false;
                return
            }
            this.show = dom.scrollTop >= 500
        },
        handleClick(){
            //回到顶部
            this.$bus.$emit("setMainScroll",0);
        }
    }
}
</script>

<style scoped lang="less">
@import "~@/styles/var.less";
.to-top-container{
    background: @primary;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    position: fixed;
    right:50px;
    bottom:50px;
    z-index: 99;
    line-height: 50px;
    cursor: pointer;
    text-align: center;
}

</style>