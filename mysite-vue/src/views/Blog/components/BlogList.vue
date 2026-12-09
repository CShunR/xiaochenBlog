<template>
  <div class="blog-list-container" v-loading="isLoading" ref="mainContainer">
    <ul>
      <li v-for="item in data.rows" :key="item.id">
        <div class="thumb" v-if="item.thumb">
          <router-link :to="{
                name: 'BlogDetail',
                params:{
                    id: item.id
                }
          }">
            <img
              v-lazy="item.thumb"
              :alt="item.title"
              :title="item.title"
            />
          </router-link>
        </div>
        <div class="main">
          <router-link :to="{
                name: 'BlogDetail',
                params:{
                    id: item.id
                }
          }">
            <h2>{{item.title}}</h2>
          </router-link>
          <div class="aside">
            <span>日期：{{formatDate(item.createDate)}}</span>
            <span>浏览：{{item.scanNumber}}</span>
            <span>评论{{item.commentNumber}}</span>
            <router-link v-if="item.category && item.category.id" :to="{
                name: 'CategoryBlog',
                params:{
                    categoryId: item.category.id
                }
            }" >{{item.category ? item.category.name : '未分类'}}</router-link>
            <span v-else>未分类</span>
          </div>
          <div class="desc">
            {{item.description}}
          </div>
        </div>
      </li>
    </ul>
    <Empty v-if="data.rows.length === 0 && !isLoading"/>

    <!-- 分页放到这里 -->
     <Pager 
        v-if="data.total"
        :current="routeInfo.page" 
        :total="data.total" 
        :limit="routeInfo.limit"
        :visibleNumber="10"
        @pageChange="handlePageChange"
     />
  </div>
</template>
<script>
import Pager from "@/components/Pager";
import fetchData from "@/mixins/fetchData.js";
import {getBlogs} from "@/api/blog.js";
import {formatDate} from "@/utils";
import mainScroll from "@/mixins/mainScroll.js";
import Empty from "@/components/Empty"

export default {
    mixins: [fetchData({ total:0, rows: [] }), mainScroll("mainContainer")],
    components: {
        Pager,
        Empty
    },
    computed: {
        //获取路由信息
        routeInfo(){
            const categoryId = this.$route.params.categoryId || -1;
            // console.log("获取路由信息",this.$route.params.categoryId,categoryId)
            const page = +this.$route.query.page || 1;
            const limit = +this.$route.query.limit || 10;
            return{
                categoryId,
                page,
                limit
            }
        }
    },
    methods: {
        async fetchData(){
            
            return await getBlogs(this.routeInfo.page,this.routeInfo.limit,this.routeInfo.categoryId);
        },
        formatDate,
        handlePageChange(newPage){
            const query = {
                page:newPage,
                limit: this.routeInfo.limit
            }
            //跳转到当前的分类id 当前的页容量  newPage的页码
            if(this.routeInfo.categoryId == -1){
                //当前没有分类
                this.$router.push({
                    name: "Blog",
                    query
                })
            }else{
                this.$router.push({
                    name: "CategoryBlog",
                    query,
                    params: {
                        categoryId: this.routeInfo.categoryId
                    }
                })
            }
        },
    },
    watch: {
      //page组件被点击时，会改变路由。watch方法时监听路由，当发生改变的时候运行
        async $route(){
            this.isLoading = true;
            this.$refs.mainContainer.scrollTop = 0;
            const resp = await this.fetchData();
            // 请求失败时保留兜底结构，避免 data 变 null 后模板取值报错
            this.data = resp == null ? { total: 0, rows: [] } : resp;
            this.isLoading = false;
        }
    }
}

</script>


<style scoped lang="less">
@import "~@/styles/var.less";
.blog-list-container {
  line-height: 1.7;
  position: relative;
  padding: 20px;
  overflow-y: auto;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  scroll-behavior: smooth;
  ul {
    list-style: none;
    margin: 0;
    padding: 0;
  }
}
li {
  display: flex;
  padding: 15px 0;
  border-bottom: 1px solid @gray;
  .thumb {
    flex: 0 0 auto;
    margin-right: 15px;
    img {
      display: block;
      max-width: 200px;
      border-radius: 5px;
    }
  }
  .main {
    flex: 1 1 auto;
    h2 {
      margin: 0;
    }
  }
  .aside {
    font-size: 12px;
    color: @gray;
    span {
      margin-right: 15px;
    }
  }
  .desc {
    margin: 15px 0;
    font-size: 14px;
  }
}
</style>

