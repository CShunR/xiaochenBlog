<template>
  <ul class="contact-container">
        <li>       
         <a target="_blank" :href="data.github">
            <div class="icon">
                <Icon type="github"/>
            </div>
            <span>{{ data.githubName }}</span>
        </a>
    </li>
        <li>       
         <a :href="`mailto:${data.mail}`">
            <div class="icon">
                <Icon type="mail"/>
            </div>
            <span>{{data.mail}}</span>
        </a>
    </li>
    <li>       
         <a :href="`tencent://message/?Menu=yes&uin=${data.qq}&Service=300&sigT=45a1e5847943b64c6ff3990f8a9e644d2b31356cb0b4ac6b24663a3c8dd0f8aa12a595b1714f9d45`">
            <div class="icon">
                <Icon type="qq"/>
            </div>
            <span>{{data.qq}}</span>
        </a>
        <div class="pop">
            <img :src="data.qqQrCode" alt="小陈的QQ" @error="onQrError"/>
        </div>
    </li>
        <li>       
         <a href="javascript:;">
            <div class="icon">
                <Icon type="weixin"/>
            </div>
            <span>{{data.weixin}}</span>
        </a>
        <div class="pop">
            <img :src="data.weixinQrCode" alt="小陈的微信" @error="onQrError"/>
        </div>
    </li>
  </ul>
</template>

<script>
import Icon from "@/components/Icon";
import { mapState } from "vuex";
export default {
    components: {
        Icon 
    },
    computed: {
        ...mapState("setting", ["data"])
    },
    methods: {
        // 二维码缺失时回退默认二维码，避免弹出裂图
        onQrError(e) {
            const fallback = "/static/images/zuotian9652.jpg";
            if (e.target.src.indexOf(fallback) === -1) {
                e.target.src = fallback;
            }
        }
    }
}
</script>

<style lang="less" scoped>
@import "~@/styles/var.less";
@import "~@/styles/mixin.less";
.contact-container{
    list-style: none;
    padding: 0;
    margin: 20px;
    width: 100%;
    color: @gray;
    @itemHeight:30px;

    li{
        height: 30px;
        line-height: 30px;
        margin:14px 0;
        position: relative;

        &:hover{
            .pop{
                transform: scaleY(1);
            }
        }
        a{
            display: flex;
            align-items: center;
            cursor: pointer;
            span{
                font-size: 14px;
            }
            .icon{
                width: 36px; 
                font-size: 16px; 
            }
        }
        .pop{
            position: absolute;
                width:110px;
                height: 110px;
                background-color: #fff;
                text-align: center;
                border-radius: 10px;
                position: absolute;
                left: 0px;
                bottom: @itemHeight + 5px;
                padding: 10px 15px;
                transform: scaleY(0);
                transform-origin: center bottom;
                transition: .33s;

            &::after{
                content: "";
                position: absolute;
                width: 8px;
                height: 8px;
                background: rgb(255, 255, 255);
                left:50%;
                bottom: -4px;
                transform: translateX(-50%) rotate(45deg);
            }
            img{
                width:100px;
                height: 100px;
                margin-top: 5px;
            }

        }
         
    }
}
</style>