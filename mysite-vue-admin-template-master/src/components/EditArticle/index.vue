<template>
  <div class="ariticle-contanienr">
    <!-- 文章标题 -->
    <div class="block">文章标题</div>
    <div style="margin-bottom: 15px;">
      <el-input v-model="form.title" placeholder="请输出文章标题" />
    </div>
    <!-- 文章编辑 -->
    <div class="block">文章编辑</div>
    <Editor
      ref="tostuiEditor"
      :initial-value="form.editorText"
      height="600px"
      :options="editorOptions"
    />
    <!-- 文章描述 -->
    <div class="block">文章编辑</div>
    <el-input v-model="form.description" type="textarea" :autosize="false" resize="none" placeholder="请输入文章描述" />
    <!-- 文章头图 -->
    <Upload v-model="form.thumb" upload-title="文章头图" />
    <!-- 文章描述 -->
    <div class="block">选择分类</div>
    <el-select slot="prepend" v-model="form.categoryId" placeholder="请选择文章分类">
      <el-option v-for="item in blogTypeList" :key="item.id" :label="item.name" :value="item.id" />
    </el-select>
    <el-button class="button" type="primary" style="margin-top:15px" @click="addArticleHandle">{{ mode === "add" ? "发布文章":"修改文章" }}</el-button>
  </div>

</template>

<script>
import '@toast-ui/editor/dist/i18n/zh-cn.js'
import '@toast-ui/editor/dist/toastui-editor.css'
import { Editor } from '@toast-ui/vue-editor'
import Upload from '@/components/Upload/index.vue'
import { getBlogType } from '@/api/blogType'

import { editBlog, findOneBlog, addBlog } from '@/api/blog'
export default {
  components: {
    Editor,
    Upload
  },
  props: ['mode'],
  data() {
    return {
      form: {
        title: '', // 文章标题,
        editorText: '', // 用户编辑的内容
        description: '', // 文章的描述
        thumb: '', // 文章头图,
        categoryId: '' // 选择分类,
      },
      blogTypeList: [], // 存放博客分类
      imageUrl: '', // 图片在服务器的地址
      editorOptions: {
        language: 'zh-CN'
      }
    }
  },
  created() {
    this.fetchData()
  },
  methods: {
    fetchData() {
      getBlogType().then(res => {
        // console.log(res.data)
        this.blogTypeList = res.data
      })
      if (this.mode === 'edit') {
        this.id = this.$route.params.id

        findOneBlog(this.id).then(({ data }) => {
          console.log(data)
          this.form = data
          this.form.categoryId = data.categoryId ? '' : data.categoryId
          this.$refs.tostuiEditor.invoke('setHTML', data.htmlContent)
        })
      }
    },
    addArticleHandle() {
      // 添加文章的业务逻辑，获取表单内容吗，发送请求
      const html = this.$refs.tostuiEditor.invoke('getHTML')
      const mark = this.$refs.tostuiEditor.invoke('getMarkdown')
      // console.log("发布成功",markdown)
      // 组装要传递给服务器的对象
      const { editorText, ...newFrom } = this.form
      const obj = {
        ...newFrom,
        createDate: new Date().getTime(),
        toc: [],
        htmlContent: html,
        markdownContent: mark
      }
      console.log('发送到服务器')
      // 发送到服务器
      if (!obj.title || !obj.description || !obj.htmlContent || !obj.categoryId) {
        this.$message.error('请填写所有内容！！！')
        return
      }
      if (this.mode === 'add') {
        addBlog(obj).then(res => {
          this.$router.push('/blogList')
        })
      } else {
        editBlog({ id: this.form.id, data: obj }).then(res => {
          this.$router.push('/blogList')
          this.$message.success('文章内容修改成功！！')
        })
      }
    }
  }
}
</script>

<style scoped>
.block{
  margin: 15px 0;
  font-weight: 100;
}
.button{
  display: block;
}
.ariticle-contanienr{
  padding: 10px
}

</style>
