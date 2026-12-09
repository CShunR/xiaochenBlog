<template>
    <Layout class="detail-container">
        <div ref="mainContainer" class="main-container" v-loading="isLoading">
            <BlogDetail :blog="data"  v-if="data"/>
            <BlogComment v-if="!isLoading" />
        </div>

        <template #right>
            <div class="right-container" v-loading="isLoading">
                <DetailTOC :toc="data.toc" v-if="data && data.toc"/>
            </div>
        </template>
    </Layout>
</template>

<script>
import fetchData from '@/mixins/fetchData';
import {getBlog}  from "@/api/blog.js";
import Layout from "@/components/Layout";
import BlogDetail from './components/BlogDetail.vue';
import DetailTOC from './components/DetailTOC.vue';
import BlogComment from './components/BlogComment.vue';

import mainScroll from '@/mixins/mainScroll.js';

import {titleController} from "@/utils";



export default {
    mixins: [fetchData({}), mainScroll("mainContainer")],
    components: {
        Layout,
        BlogDetail,
        DetailTOC,
        BlogComment
    },
    methods: {
        async fetchData(){
            //获取单篇文章;
            const resp = await getBlog(this.$route.params.id)
            //有可能文章数据不存在，就需要跳转到404页面
            if(resp){
                titleController.setRouteTitle(resp.title);
                return resp;
            }
            // 文章不存在时跳到 404，并返回空对象，避免 data 为 undefined 时模板取值报错
            this.$router.push({ name: "NotFound" });
            return {};
        }
    },
    updated(){
        const hash = location.hash;
        location.hash = "";
        setTimeout(() => {
             location.hash = hash;
        },500)
    }
}
</script>

<style lang="less" scoped>
.detail-container{

    .main-container{
        overflow-y: auto;
        height: 100%;
        box-sizing: border-box;
        padding: 20px;
        width: 100%;
        overflow-x: hidden;
        scroll-behavior: smooth;
    }
    .right-container{
        width: 300px;
        overflow-y: auto;
        height: 100%;
        box-sizing: border-box;
        position: relative;
        padding: 20px;
    }

}

</style>