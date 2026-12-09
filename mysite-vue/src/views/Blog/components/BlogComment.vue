<template>
    <MessageArea 
        title="评论列表"  
        :subTitle="(`${data.total}`)"
        :list="data.rows" 
        :isListLoading="isLoading"
        @submit="handleSubmit"
    />
</template>
<script>
import MessageArea from "@/components/MessageArea";
import fetchData from "@/mixins/fetchData.js";
import {getComments,postComment} from "@/api/blog.js";

export default {
    mixins: [fetchData({total: 0, rows:[]})],
    components: {
        MessageArea
    },
    data(){
        return {
            page:1,
            limit:10
        }
    },
    created(){
        this.$bus.$on("mainScroll", this.handleScroll);
    },
    computed: {
        hasMore(){
            return this.data.rows.length < this.data.total;
        }
    },
    destroyed(){
        this.$bus.$off("mainScroll", this.handleScroll);
    },
    methods: {
        //判断有没有在底部
        handleScroll(dom){
            if(this.isLoading || !dom){return}
            const range = 100;   //定一个可以接受的范围，在这个范围内就算到达了底部
            //底部如何计算scrollHeight（外层容器总高度） = scrollTtop（视口距离顶部的距离） + clientHeight（视口高度）
            const dec = Math.abs(dom.scrollTop + dom.clientHeight - dom.scrollHeight)
            if(dec <= range){
                this.fetchMore()
            }
        },
        async fetchData(){
            return await getComments(this.$route.params.id,this.page,this.limit);
        },
        //加载更多评论,加载下一页
        async fetchMore(){
            //如果 this.data.rows(也就是正在显示的评论数组的长度大于总数据的条数时，就没有下一页的数据了)
            if(!this.hasMore){return}
            this.isLoading = true;
            this.page ++;
            const resp = await this.fetchData();
            if(!resp){ this.isLoading = false; return }
            this.data.total = resp.total;
            this.data.rows = this.data.rows.concat(resp.rows);
            this.isLoading = false;
        },
        async handleSubmit(formData, callback){
            const res = await postComment({
                blogId: this.$route.params.id,
                ...formData
            });
            if(!res){ return }               // 提交失败时拦截器已提示，不往列表里塞空数据
            this.data.rows.unshift(res);
            this.data.total ++;
            callback("评论成功");
        }
    }
}
</script>