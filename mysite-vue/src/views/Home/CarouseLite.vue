<template>
  <div 
    class="carousel-item-container"
    ref="container"
    @mousemove="handleMouseMove"  
    @mouseleave="handleMouseLeave"
  >
        <div class="carousel-img" :style="imagePosition" ref="image">
            <ImageLoader :src="carousel.bigImg" :placeholder="carousel.midImg" @load="showWords"  />
        </div>


        <div class="title" ref="title">{{carousel.title}}</div>
        <div class="desc" ref="desc">{{carousel.description}}</div>

  </div>
</template>

<script>
import ImageLoader from "@/components/ImageLoader";
export default {
    components: {
        ImageLoader,
    },
    props: ["carousel"],
    data(){
        return {
            titleWidth: 0,         //title文字的宽度
            descWidth: 0,            //desc文字的宽度
            containerSize: null,    //外层容器的尺寸，小的
            innerSize: null,       //里面容器的尺寸，图片基于容器夸大1.1倍

            mouseX: 0,            //鼠标的横坐标
            mouseY: 0,             //鼠标的纵坐标

        }
    },
    computed: {
        imagePosition(){
            if(!this.innerSize || !this.containerSize){
                return 
            }

            const extraWidth = this.innerSize.width - this.containerSize.width;   //多出来的宽度
            const extraHeight = this.innerSize.height - this.containerSize.height;   //多出来的高度

            //图片需要移动的数据。  图片需要移动的left / 鼠标位置 = 多出来的宽度/容器宽度 
            const left = -extraWidth /this.containerSize.width *this.mouseX;
            const top =  -extraHeight/this.containerSize.height *this.mouseY;

            return {
                transform: `translate(${left}px,${top}px)`,
            }
        },
        center(){
            //让图片基于容器居中处理
            return {
                x: this.containerSize.width / 2,
                y: this.containerSize.height /2
            }
        }
    },
    mounted(){
        //获取文字的宽度
        this.titleWidth = this.$refs.title.clientWidth;
        this.descWidth = this.$refs.desc.clientWidth;
        
        this.setSize();
        //一开始就让图片居中
        this.mouseX = this.center.x;
        this.mouseY = this.center.y;
        //监听窗口变化
        window.addEventListener("resize", this.setSize)
    },
    destroyed(){
        //组件注销时候，清除监听事件
        window.removeEventListener("resize", this.setSize)
    },
    methods: {
        showWords(){
            //文字刚开始是透明度控制的，获取到宽度后，改成宽度控制文字的显示
            this.$refs.title.style.opacity = 1;
            this.$refs.title.style.width = 0;

            this.$refs.desc.style.opacity = 1;
            this.$refs.desc.style.width = 0;
            //强制渲染一次
            this.$refs.title.clientHeight;

            this.$refs.title.style.transition = "1s";
            this.$refs.title.style.width = this.titleWidth + "px";


            this.$refs.desc.style.transition = "2s 1s";
            this.$refs.desc.style.width = this.descWidth + "px";
        },
        setSize(){
            //获取显示容器的高宽值，
            this.containerSize = {
                width: this.$refs.container.clientWidth,
                height: this.$refs.container.clientHeight,
            }
            //获取内图片的高宽值，
            this.innerSize = {
                width: this.$refs.image.clientWidth,
                height: this.$refs.image.clientHeight,
            }
        },
        handleMouseMove(e){
            //获取鼠标在容器内的位置
            const rect = this.$refs.container.getBoundingClientRect();
            this.mouseX = e.clientX - rect.left;
            this.mouseY = e.clientY - rect.top;
        },
        //鼠标移出时图片居中
        handleMouseLeave(){
            this.mouseX = this.center.x;
            this.mouseY = this.center.y;
        }
    }
}
</script>

<style lang="less" scoped>
@import "~@/styles/var.less";
.carousel-item-container{
    // background: @dark;
    color: aliceblue;
    width: 100%;
    height: 100%;
    position: relative;
    overflow: hidden;
    .carousel-img{
        width: 110%;
        height: 110%;
        position: absolute;
        top:0;
        left: 0;
        transition: 0.33s;
    }
    .title,.desc{
        position: absolute;
        left: 30px;
        letter-spacing: 3px;
        color: #fff;
        text-shadow: 1px 0 0 rgba(0,0,0,0.5), -1px 0 0 rgba(0,0,0,0.5), 0 -1px 0 rgba(0,0,0,0.5), 0 1px 0 rgba(0,0,0,0.5);
        overflow: hidden;
        white-space: nowrap;
        opacity: 0;
    }
    .title{
        top: calc(50% - 40px);
        font-size: 2em;
    }
    .desc{
        top: calc(50% + 20px);
        font-size: 1em;
        color: lighten(@gray,20%);
    }
}
</style>