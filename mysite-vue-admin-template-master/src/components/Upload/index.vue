<template>
  <div class="upload-container">
    <!-- 上传组件的标题 -->
    <div class="block">{{ uploadTitle }}</div>
    <!-- 上传的控件 -->
    <el-upload
      class="avatar-uploader"
      action="/api/upload"
      :show-file-list="false"
      :on-success="handleAvatarSuccess"

      :headers="header"
    >
      <img v-if="value" :src="value" class="avatar">
      <i v-else class="el-icon-plus avatar-uploader-icon" />
    </el-upload>
  </div>
</template>

<script>
export default {

  props: {
    value: {
      type: String,
      default: ''
    },
    uploadTitle: {
      type: String,
      default: ''
    }
  },
  computed: {
    header() {
      return {
        'Authorization': 'Bearer ' + localStorage.getItem('adminToken')
      }
    }
  },
  methods: {
    handleAvatarSuccess(res, file) {
      if (!res.code && res.data) {
        // 说明上传成功服务器给我返回了一个图片上传后的地址
        console.log(res, res.data, file)
        this.$emit('input', res.data)
      }
    }

  }
}
</script>

<style scoped>
.upload-container{
  display: flex;
  flex-direction:column
}

.block{
    margin: 15px 0;
    font-weight: 100;
}

  .avatar-uploader .el-upload {

    cursor: pointer;
    position: relative;
    overflow: hidden;
  }
  .avatar-uploader .el-upload:hover {
    border-color: #409EFF;
  }
  .avatar-uploader-icon {
    font-size: 28px;
    color: #8c939d;
    width: 178px;
    height: 178px;
    line-height: 178px;
    text-align: center;
    border: 1px dashed #d9d9d9;
    border-radius: 6px;
  }
  .avatar {
    width: 178px;
    height: 178px;
    display: block;
  }
img{
  object-fit: cover;
}
</style>

