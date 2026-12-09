<template>
  <div class="home-container" @wheel="handleWheel" v-loading="loading">

    <ul class="carousel-container" :style="{marginTop:marginTop}" ref="carouselContainer" @transitionend="handleTransitionEnd">
      <li v-for="item in data" :key="item.id">
        <CarouseLite :carousel="item"/>
      </li>
    </ul>
    <!-- 上翻页 -->
    <div class="icon icon-up" v-show="index >= 1" @click="switchTo(index-1)">
        <Icon type="arrowUp"/>
    </div>
    <!-- 下翻页 -->
    <div class="icon icon-down" v-show="index < data.length -1" @click="switchTo(index+1)">
        <Icon type="arrowDown"/>
    </div>
    <!-- 右边的三个圈圈 -->
    <ul class="indicator">
      <li v-for="(item,i) in data" :key="item.id" :class="{
        active: i === index,
      }" @click="switchTo(i)"></li>

    </ul>
  </div>
</template>
<script>
import {mapState} from "vuex";
import CarouseLite from "./CarouseLite.vue";
import Icon from "@/components/Icon";
export default {
  data(){
    return {
      index: 0,                 //当前显示是第几张轮播图
      containerHeight: 0,       //整个容器的高度
      switching: false,         //是否正在切换中   
    }
  },
  created(){
    
     this.$store.dispatch("banner/fetchData");
  },
  components: {
    CarouseLite,
    Icon,
  },
  computed:{
    //移动ul的top
    marginTop(){
      return -this.index * this.containerHeight +"px";
    },
    ...mapState("banner",["loading", "data"])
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
      }else if(e.deltaY > 5 && this.index < this.data.length -1){
        //往下滚动
        this.switching = true; 
        this.index++
      }

    },
    handleTransitionEnd(){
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
ul{
  list-style: none;
}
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
      animation: jump-down 2s infinite;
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
    @keyframes jump-down{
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