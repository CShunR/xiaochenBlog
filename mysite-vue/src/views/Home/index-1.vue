<template>
  <div class="home-container" @wheel="handleWheel">
    <ul class="carousel-container" :style="{marginTop:marginTop}" ref="carouselContainer" @transitionend="handleStransitionEnd">
      <li v-for="item in banners" :key="item.id">
        <CarouseLite :carousel="item"/>
      </li>
    </ul>
    <div class="icon icon-up" v-show="index >= 1" @click="switchTo(index-1)">
        <Icon type="arrowUp"/>
    </div>
    <div class="icon icon-down" v-show="index < banners.length -1" @click="switchTo(index+1)">
        <Icon type="arrowDown"/>
    </div>
    <ul class="indicator">
      <li v-for="(item,i) in banners" :key="item.id" :class="{
        active: i === index,
      }" @click="switchTo(i)"></li>

    </ul>
    <Loading v-if="isLoading" />
  </div>
</template>

<script>
import CarouseLite from "./CarouseLite.vue";
import Icon from "@/components/Icon";
import {getBanners} from "@/api/banner.js";
import Loading from "@/components/Loading";
export default {
  data(){
    return {
      banners: [],              //data数据
      index: 0,                 //当前显示是第几张轮播图
      containerHeight: 0,       //整个容器的高度
      switching: false,         //是否正在切换中
      isLoading: true         //正在加载的动画是否显示        
    }
  },

  components: {
    CarouseLite,
    Icon,
    Loading
  },
  async created(){
    //获取数据
    this.banners = await getBanners();
    this.isLoading = false
  },
  computed:{
    //移动ul的top
    marginTop(){
      return -this.index * this.containerHeight +"px";
    }
  },
  mounted(){
    //做兼容处理，实时监听显示窗口大小，
    this.containerHeight = this.$refs.carouselContainer.clientHeight;
    window.addEventListener("resize", this.handleResize)
  },
  destroyed(){
    //注销组件的时候关闭监听事件
    window.removeEventListener("resize", this.handleResize)
  },
  methods: {
    //切换轮播图
    switchTo(i){
      this.index = i
    },
    handleWheel(e){
      if(this.switching){
        return
      }

      if(e.deltaY < -5 && this.index > 0){
        //往上滚动
        this.switching = true; 
        this.index--
      }else if(e.deltaY > 5 && this.index < this.banners.length -1){
        //往下滚动
        this.switching = true; 
        this.index++
      }

    },
    handleStransitionEnd(){
      //过渡动画结束的时候才能翻动下页
      this.switching = false;
    },
    handleResize(){
          this.containerHeight = this.$refs.carouselContainer.clientHeight;
    }
  }
}

</script>

<style lang="less" scoped>
@import "~@/styles/mixin.less";
@import "~@/styles/var.less";
.home-container{
  width: 100%;
  height: 100%;
  position: relative;
  overflow: hidden;


  .carousel-container{
    width: 100%;
    height: 100%;
    transition: 500ms;
    li{
      width: 100%;
      height: 100%;
    }
  }
  .icon{
    .self-center();
    font-size: 30px;
    color: @gray;
    cursor: pointer;
    transform: translateX(-50%);
    @gap:25px;
    &.icon-up{
      top: @gap;
      animation: jump-up 2s infinite;
    }
    &.icon-down{
      top: auto;
      bottom: @gap;
      animation: jump-dwom 2s infinite;
    }
    @jump:5px;
    @keyframes jump-up{
      0% {
        transform:translate(-50%, @jump);
      }
      50% {
        transform:translate(-50%, -@jump);
      }
      100% {
        transform:translate(-50%, @jump);
      }
    }
    @keyframes jump-dwom{
      0% {
        transform:translate(-50%, -@jump);
      }
      50% {
        transform:translate(-50%, @jump);
      }
      100% {
        transform:translate(-50%, -@jump);
      }
    }
  }

  .indicator{
    .self-center();
    transform: translateY(-50%);
    left: auto;
    right: 25px;
    li{
      width: 7px;
      height: 7px;  
      background: @words;
      border: 1px solid #ffffff;
      border-radius: 50%; 
      cursor: pointer;  
      margin-bottom: 10px;
      box-sizing:border-box;
      &.active{
        background: #fff;
      }
     }
  
  }
}
</style>

//有俩种方法实现loading加载动画，这页面使用的是最简单的用组件方式引入。另一个页面使用的是指令。