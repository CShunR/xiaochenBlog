<template>
  <div class="app">
    <ImageLoader 
      src="https://images.pexels.com/photos/33109/fall-autumn-red-season.jpg?fit=crop&crop=entropy&w=3456&h=2304"
      placeholder="https://images.pexels.com/photos/33109/fall-autumn-red-season.jpg?w=100"
      @load="handleLoad"
      :duration="5000"
    />
  </div>
</template>
<script>

import ImageLoader from './components/ImageLoader';
export default {
  components: {
    ImageLoader
  },
  methods: {
    handleLoad(){
      console.log("图片加载完成")
    }
  }
}

</script>

<style>
.app{
  width: 500px;
  height: 400px;
  border: 2px solid #000;
  margin: 0 auto;
}
</style>

