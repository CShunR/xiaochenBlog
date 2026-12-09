<template>
    <div class="image-loader-container">
        <img class="placeholder" :src="placeholder" alt="" v-if="!everythingDone"/>
        <img @load="handleLoad" @error="handleError" class="origin" :src="src" alt="" :style="{opacity:originOpacity,transition:`${duration}ms`}" />
    </div>
</template>

<script>
export default {
    props: {
        src: {
            type: String,
            required: true
        },
        placeholder: {
            type: String,
            required: true
        },
        duration: {
            type: Number,
            default: 500.
        }
    },
    data(){
        return {
            originLoaded: false,   //原图是否加载完成
            everythingDone: false,  //是否一切都完成了
        }
    },
    computed: {
        originOpacity(){
            return this.originLoaded ? 1:0;
        }
    },
    methods: {
        finish(){
            this.originLoaded = true
            setTimeout(()=>{
                this.everythingDone =true
                this.$emit("load")
            },this.duration)
        },
        handleLoad(){
            this.finish()
        },
        // 原图加载失败（历史图片缺失）也走完成流程，保证上层轮播标题/描述正常显示，不卡在空白态
        handleError(){
            this.finish()
        }
    }
}
</script>

<style lang="less" scoped>
@import "~@/styles/mixin.less";


.image-loader-container{
    width: 100%;
    height: 100%;
    position: relative;
    img{
        .self-fill();
        object-fit: cover;

    }

    .placeholder{
        filter: blur(23px);
        overflow: hidden;
    }
}
</style>