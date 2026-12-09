<template>
    <form id="data-form-container" ref="form" class="data-form-container" @submit.prevent="handleSubmit">
        <div class="form-item">
            <div class="input-area">
                <input type="text" placeholder="用户昵称" v-model.trim="formData.nickname" maxlength="10"/>
                <span class="tip">{{formData.nickname.length}}/10</span>
            </div>
            <div class="error">{{error.nickname}}</div>
        </div>

        <div class="form-item">
            <div class="text-area">
                <textarea placeholder="请输入文本" v-model.trim="formData.content" maxlength="300" />
                <span class="tip">{{formData.content.length}}/300</span>
            </div>
            <div class="error">{{error.content}}</div>
        </div>

        <div class="form-item">
            <div class="button-area">
                <button :disabled="isSubmitting">{{ isSubmitting?"提交中...":"提交" }}</button>
            </div>
        </div>
    </form>
</template>
<script>
export default {
    data(){
        return {
            formData: {
                nickname: "",
                content: ""
            },
            error: {
                nickname: "",
                content: ""
            },
            //这时提交按钮的锁，未提交值为false
            isSubmitting: false
        }
    },
    methods: {
        //表单提交
        handleSubmit(){
            this.error.nickname = this.formData.nickname ? "":"请填写昵称";
            this.error.content =  this.formData.content ? "": "请填写内容"
            //如果this.error有错误就不处理
            if(this.error.nickname || this.error.content){ return }
            this.isSubmitting = true;
            this.$emit("submit", this.formData , (successMsg) => {
                this.$showMessage({
                    content: successMsg,
                    type: "success",
                    container: this.$refs.form,
                    duration: 1000,
                    callback: ()=> {
                        this.isSubmitting = false;
                        this.formData.nickname = "";
                        this.formData.content = "";
                    }
                })
            });
        }
    }
}
</script>

<style lang="less" scoped>
@import "~@/styles/var.less";
.data-form-container{
    overflow: hidden;
    padding: 20px;
    box-sizing: border-box;
    .form-item{
        margin-bottom: 8px;
        .input-area{
            width: 50%;
            position: relative;
            background: lavender;
        }
        .text-area{
            position: relative;
        }
        input,
        textarea {
            display: block;
            width: 100%;
            box-sizing: border-box;
            border: 1px dashed @gray;
            outline: none;
            color: @words;
            font-size: 14px;
            border-radius: 4px;
            &:focus {
                border-color: @primary;
            }
        }
        .tip {
            position: absolute;
            right: 5px;
            bottom: 5px;
            color: #b4b8bc;
            font-size: 12px;
        }
        input {
            padding: 0 15px;
            height: 40px;
        }
        textarea {
            resize: none;
            padding: 8px 15px;
            height: 120px;
        }
    }
    .error {
        margin-top: 6px;
        color: @danger;
        font-size: 14px;
        height: 20px;
        line-height: 20px;
    }
    button {
        position: relative;
        cursor: pointer;
        border: none;
        outline: none;
        width: 100px;
        height: 34px;
        color: #fff;
        border-radius: 4px;
        background: @primary;
        &:hover {
            background: darken(@primary, 10%);
        }
        &:disabled {
            background: lighten(@primary, 20%);
            cursor: not-allowed;
        }
    }
}

</style>