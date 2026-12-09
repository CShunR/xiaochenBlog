<template>
  <div class="home-contaienr" ref="container">
      <h1>我是首页</h1>
      <button @click="hanldeClick">按钮</button>
  </div>
</template>

<script>

export default {

  methods: {
    hanldeClick(){

      this.$showMessage({
        content:"评论成功",
        type:"success",
        container:this.$refs.container,
        callback: function (){
          console.log("完成！！")
        }
      });
    }
  }
}
</script>

<style>
.home-contaienr{
  background: lightblue;
  width: 300px;
  height: 500px;
  border: 1px solid;
  margin: 50px auto;
}
</style>