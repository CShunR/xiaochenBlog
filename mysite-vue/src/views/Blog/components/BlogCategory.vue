<template>
  <div class="blogCategory-container" v-loading="isLoading" >
    <h2>文章分类</h2>
    <RightList :list="list" @select="handleSelect"/>
  </div>
</template>

<script>
import RightList from './RightList.vue';
import fetchData from '@/mixins/fetchData.js';
import {getBlogtypes as getBlogCategories} from "@/api/blog.js"
export default {
    mixins:[fetchData([])],
    components: {
        RightList
    },
    computed: {
        //-1为拿所有数据。categoryId为某一个分类
        categoryId(){
            return this.$route.params.categoryId || -1
        },
        list(){
            const totalArticleCount = this.data.reduce((a,b)=> a + b.articleCount , 0);
            const result = [{name: "全部",id:-1,articleCount:totalArticleCount},
                ...this.data
            ];
            return result.map(it => ({
                ...it,
                isSelect: it.id == this.categoryId,
                aside:`${it.articleCount}篇`
            }))
        },
        limit(){
            return +this.$route.query.limit || 10
        }
    },
    methods: {
        async fetchData(){
            //分类列表合集[HTML,CSS...]
            return await getBlogCategories()
        },
        handleSelect(item){
             const query = {
                page: 1,
                limit: this.limit
            }
            //跳转到当前的分类id 当前的页容量  newPage的页码
            if(item.id == -1){
                //当前没有分类,更改路由   
                this.$router.push({
                    name: "Blog",
                    query
                })
            }else{
                this.$router.push({
                    name: "CategoryBlog",
                    query,
                    params: {
                        categoryId: item.id
                    }
                })
            }
        }
    }
}
</script>

<style lang="less" scoped>
.blogCategory-container{
    width: 300px;
    box-sizing: border-box;
    padding: 20px;
    height: 100%;
    position: relative;
    overflow-y: auto;
    h2{
        font-weight: bold;
        letter-spacing: 2px;
        font-size: 1em;
        margin: 0;
    }
}
</style>