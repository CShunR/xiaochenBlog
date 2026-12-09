<template>
  <div class="app-container">
    <el-form :model="form">
      <div class="block">项目名称</div>
      <div class="block">
        <el-input v-model="form.name" />
      </div>
      <div class="block">项目描述(每一项描述以逗号分隔)</div>
      <div class="block">
        <el-input v-model="form.description" />
      </div>
      <div class="block">项目地址</div>
      <div class="block">
        <el-input v-model="form.url" />
      </div>
      <div class="block">GitHub地址</div>
      <div class="block">
        <el-input v-model="form.github" placeholder="请输入github地址" />
      </div>
      <div class="thumb block">
        <Upload v-model="form.thumb" upload-title="预览图" />
      </div>
      <div class="block">项目等级</div>
      <div class="block" label="排序等级">
        <el-select v-model="form.order" placeholder="分类等级">
          <el-option value="1">1</el-option>
          <el-option value="2">2</el-option>
          <el-option value="3">3</el-option>
          <el-option value="4">4</el-option>
          <el-option value="5">5</el-option>
        </el-select>
      </div>
    </el-form>

    <el-button type="primary" @click="addProjectHandle">确定</el-button>
  </div>
</template>

<script>
import { addProject } from '@/api/project'
import Upload from '@/components/Upload'
export default {
  components: {
    Upload
  },
  data() {
    return {
      form: {
        name: '',
        description: '',
        url: '',
        github: '',
        thumb: '',
        order: 1
      }
    }
  },
  methods: {
    addProjectHandle() {
      // 防止用户输入的description是中文的逗号，需要把中文逗号全部转换成英文的逗号。然后以逗号为分割转换成数组
      const newDescription = this.form.description.replace(/，/g, ',').split(',')
      const newOrderString = parseInt(this.form.order)
      const obj = {
        ...this.form,
        description: newDescription,
        order: newOrderString
      }
      addProject(obj).then(() => {
        this.$message({
          type: 'success',
          message: '添加项目成功!'
        })
        this.$router.push('/projectList')
      })
    }
  }
}
</script>

<style scoped>
.block{
  margin-bottom: 15px;
  font-weight: 200;
}
.thumb{
  display: flex;
}
</style>

