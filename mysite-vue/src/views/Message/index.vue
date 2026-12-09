<template>
  <div class="message-container" ref="messageContainer">
    <MessageArea title="留言板" :subTitle="`(${data.total})`" :isListLoading="isLoading" :list="data.rows" @submit="handleSubmit"/>
  </div>
</template>

<script>
import MessageArea from "@/components/MessageArea";
import fetchData from "@/mixins/fetchData.js";
import {postMessage, getMessage} from "@/api/message.js";
import mainScroll from "@/mixins/mainScroll.js";
export default {
  mixins: [fetchData({total:0, rows: []}), mainScroll("messageContainer")],
  components: {
    MessageArea
  },
  data(){
    return {
      page: 1,
      limit: 10
    }
  },
  computed: {
    //判断有没有更多的数据
    hasMore(){
      
      return this.data.rows.length < this.data.total
    }
  },
  mounted(){
    this.$bus.$on("mainScroll", this.handleScroll);
  },
  destroyed(){
    this.$bus.$off("mainScroll", this.handleScroll);
  },
  methods: {
    async fetchData(){
      return await getMessage(this.page, this.limit);
    },
    async handleSubmit(data, callback){
      const resp = await postMessage(data);
      if(!resp){ return }                 // 提交失败时拦截器已弹过提示，这里不再改列表
      callback("感谢你的留言");

      this.data.rows.unshift(resp);
      this.data.total ++;
    },
    //处理滚动事件
    handleScroll(dom){
      if(this.isLoading || !dom){ 
        //目前正在加载更多，
        return;
      }
      const range = 100;    //顶一个可以接受的范围，在这个范围就算到达了底部
      const dec = Math.abs(dom.scrollTop + dom.clientHeight - dom.scrollHeight);
      if(dec <= range){
        this.fetchMore();
      }
    },
    async fetchMore(){
      if(!this.hasMore){
        //没有更多了
        return
      }
      this.isLoading = true;
      this.page ++;
      const resp = await this.fetchData();
      if(!resp){ this.isLoading = false; return }
      this.data.total = resp.total;
      this.data.rows = this.data.rows.concat(resp.rows);
      this.isLoading = false
    }
  }
}
</script>

<style lang="less" scoped>
.message-container{
  width: 100%;
  height: 100%;
  overflow-y: auto;
  padding: 25px 0;
  box-sizing: border-box;
  scroll-behavior: smooth;
  .message-area-container{
    width: 700px;
    margin: 0 auto;
  }
}
</style>