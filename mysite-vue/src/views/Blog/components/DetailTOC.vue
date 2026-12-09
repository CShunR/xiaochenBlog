<template>
    <div class="blog-toc-container">
        <h2 v-if="toc">目录</h2>
        <RightList :list="tocWidthSelect" @select="handleSelect"/>
    </div>
</template>
<script>
import RightList from './RightList.vue';
import {debounce} from "@/utils";
export default {
    components: {
        RightList
    },
    props:{
        toc: {
            type:Array,
            required:true
        }
    },
    data(){
        return {
            activeAnchor: ""
        }
    },
    computed:{
        //根据toc属性得到带有isSelect数组的toc数据
        tocWidthSelect(){
            const getTOC = (toc=[]) => {
                return toc.map(t => ({
                    ...t,
                    isSelect: t.anchor === this.activeAnchor,
                    children: getTOC(t.children)
                }))
            }
            return getTOC(this.toc);
        },
        //根据toc得到他们对应的dom元素数组
        doms(){
            let doms = [];
            const addToDoms = toc => {
                for(const t of toc){
                    doms.push(document.getElementById(t.anchor));
                    if(t.children && t.children.length){
                        addToDoms(t.children);
                    }
                }
            };
            addToDoms(this.toc);
            return doms;
        }
    },
    created(){
        this.setSelectDebounce = debounce(this.setSelect,100);
        this.$bus.$on("mainScroll", this.setSelectDebounce);
    },
    beforeDestroy(){
        this.$bus.$off("mainScroll", this.setSelectDebounce);
    },
    methods: {
        handleSelect(item){
            location.hash = item.anchor;
        },
        //设置activeAnchor
        setSelect(ScrollDom){
            if(!ScrollDom){return}
            //清空之前的激活状态, 因为后面要重新设置
            this.activeAnchor = "";
            // 判定区高度：标题进入视口顶部 200px 内就算当前章节
            const range = 200;
            for(const dom of this.doms){
                //看一下当前这个dom元素是不是被选中
                if(!dom){        //万一后端给的数据有问题，需要做一下兼容
                    continue;
                }
                //得到元素视口顶部的距离
                const top = dom.getBoundingClientRect().top;
                if(top >= 0 && top <= range){
                    this.activeAnchor = dom.id;
                    return;
                    //在规定的位置
                }else if(top>range){
                    //在规定范围的下方
                    return;
                }else {
                    //在规定范围的上方
                    this.activeAnchor = dom.id;      //先假设自己是激活的，然后看后面
                }
            }
        },
    }
}
</script>

<style lang="less" scoped>
.blog-toc-container{
    h2{
        font-weight: bold;
        letter-spacing: 2px;
        font-size: 1em;
        margin: 0;
    }
}
</style>