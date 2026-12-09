<template>
    <ul class="menu-container">
        <li v-for="(item,i) in items" :key="i">
            <RouterLink :to="{ name:item.name }" :exact="item.exact" exact-active-class="">
                <div class="icon"><Icon :type="item.icon" class="icon"/></div>
                <span class="text">{{item.title}}</span>
            </RouterLink>
        </li>
    </ul>
</template>

<script>
import Icon from "@/components/Icon"
import { RouterLink } from "vue-router";
export default {
    components: {
        Icon
    },
    data(){
        return {
            items:[{
                name: 'Home',
                title: "首页",
                icon: "home",
                exact: true,
            },{
                name: 'Blog',
                title: "文章",
                icon: "blog",
                exact: false,  //只要路径以name开头，当前菜单就是选中状态
            },{
                name: 'About',
                title: "关于我",
                icon: "about",
                exact: true,
            },{
                name: 'Project',
                title: "项目&效果",
                icon: "code",
                exact: true,
            },{
                name: 'Message',
                title: "留言板",
                icon: "chat",
                exact: true,
            }]
        }
    }
}
</script>

<style lang="less" scoped>
@import "~@/styles/var.less";
.menu-container{
    list-style: none;
    color: @gray;
    margin: 24px 0;
    li{

        height: 45px;
        line-height: 45px;
        padding: 0 5px;
        text-align: center;
        display: flex;

        &:hover{
            color: #fff;
        }
        a{
            display: inline-block;
            width: 100%;
            padding: 0 50px;
            display: flex;
            &.router-link-active{
                background: #2d2d2d;
            }
            &:hover{
                color: #fff;
            }
            .icon{
                width: 24px;
            }
            .text{
                margin-left: 10px;
            }
        }

    }
}
</style>