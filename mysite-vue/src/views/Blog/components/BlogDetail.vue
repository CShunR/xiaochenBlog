//博客详情
<template>
    <div class="blog-detail-container"  v-if="blog.category">
        <h1>{{blog.title}}</h1>
        <aside class="aside">
            <span>日期：{{formatDate(blog.createDate)}}</span>
            <span>浏览:{{blog.scanNumber}}</span>
            <a href="#data-form-container">评论:{{blog.commentNumber}}</a>
            <RouterLink :to="{
                name:'CategoryBlog',
                params: {
                    categoryId: blog.category.id
                }
                }">分类:{{blog.category.name}}</RouterLink>
        </aside>
        <div v-html="blog.htmlContent" class="markdown-body"></div>
    </div>
</template>
<script>
import {formatDate} from "@/utils";
import "@/styles/markdown.css";                   //给markdown文件加上css样式
import 'highlight.js/styles/github.css';         //给markdown文件中的js加上高亮
export default {
    props: {
        blog: {
            type: Object,
            required: true
        }
    },
    methods: {
        formatDate
    },
}
</script>
<style lang="less" scoped>
@import "~@/styles/var.less";
.blog-detail-container{
    .aside{
        font-size: 12px;
        color: @gray;
        span,a{
            margin-right: 15px;
        }
    }
    .markdown-body{
        margin: 2em 0;
    }
}
</style>