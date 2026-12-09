//专门用来配合ToTop

/**
 * 
 * @param {*} refValue 要操作的元素
 */
export default function(refValue){
    return {
        mounted(){
            //监听设置滚动高度的事件
            this.$bus.$on("setMainScroll",this.handleSetMainScroll);
            //给refValue注册滚动条事件
            this.$refs[refValue].addEventListener("scroll", this.handleMainScroll);
        },
        beforeDestroy(){
            //主件注销时，在总线程中删除setMainScroll,下的this.handleSetMainScroll方法。取消监听
            this.$bus.$off("setMainScroll",this.handleSetMainScroll);
            //主件销毁的时候需要通知其他监听者
            this.$bus.$emit("mainScroll");
            //删除refValue注册滚动条事件
            this.$refs[refValue].removeEventListener("scroll", this.handleMainScroll);
        },
        methods: {
            handleSetMainScroll(scrollTop){
                this.$refs[refValue].scrollTop = scrollTop;
            },
            handleMainScroll(){
                //触发mainScroll下的事件
                this.$bus.$emit("mainScroll", this.$refs[refValue])
            }
        }
    }
}