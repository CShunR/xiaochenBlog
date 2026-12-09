<template>
  <div class="app-container">
    <!-- //数据表格 -->
    <el-table :data="data" stripe style="width: 100%">
      <el-table-column label="序号" width="60" align="center">
        <template slot-scope="scope">{{ scope.$index + 1 }}</template>
      </el-table-column>
      <el-table-column prop="title" label="标题" width="150" align="center" />
      <el-table-column prop="description" label="描述" />

      <el-table-column label="中图预览" align="center">
        <template slot-scope="scope">
          <el-image style="width: 100px" :src="scope.row.midImg" />
        </template>
      </el-table-column>
      <el-table-column
        label="大图预览"
        align="center"
      >
        <template slot-scope="scope">
          <el-image style="width: 100px" :src="scope.row.bigImg" />
        </template>
      </el-table-column>

      <el-table-column label="操作" align="center">
        <template slot-scope="scope">
          <el-tooltip class="item" effect="dark" content="编辑" placement="top" :hide-after="2000">
            <el-button type="primary" icon="el-icon-edit" circle size="mini" @click="editBannerHandle(scope.row)" />
          </el-tooltip>
        </template>
      </el-table-column>
    </el-table>
    <!-- 弹出框@click="dialogFormVisible = true" -->
    <el-dialog title="请编辑编辑信息" :visible.sync="dialogFormVisible" top="5vh">
      <el-form :model="form">
        <el-form-item label="标题">
          <el-input v-model="form.title" autocomplete="off" />
        </el-form-item>
        <el-form-item label="描述">
          <el-input v-model="form.description" autocomplete="off" />
        </el-form-item>
        <el-row>
          <el-col :span="12">
            <Upload v-model="form.midImg" upload-title="中图上传" />
          </el-col>
          <el-col :span="12">
            <Upload v-model="form.bigImg" upload-title="大图上传" />
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取 消</el-button>
        <el-button type="primary" @click="editBannerConfirm">确 定</el-button>
      </div>

    </el-dialog>

  </div>
</template>

<script>
import { getBanner, setBanner } from '@/api/banner'
import Upload from '@/components/Upload/index.vue'
export default {
  components: {
    Upload
  },
  data() {
    return {
      data: [], // 存储数据
      dialogTableVisible: true, //
      dialogFormVisible: false, // 编辑的  对话框是否显示
      form: {
        id: '',
        midImg: '',
        bigImg: '',
        title: '',
        description: ''
      }
    }
  },
  created() {
    this.fetchData()
  },
  methods: {
    fetchData() {
      getBanner().then(res => {
        this.data = res.data
      })
    },
    editBannerHandle(bannerInfo) {
      this.form = { ...bannerInfo }
      this.dialogFormVisible = true
    },
    // 编辑banner确认
    editBannerConfirm() {
      // console.log(this.form)
      // 因为api文档要求3给首页标题都要发送过去，哪怕只改了一个
      const arr = [...this.data]
      for (let i = 0; i < arr.length; i++) {
        if (arr[i].id === this.form.id) {
          arr[i] = { ...this.form }
        }
      }

      setBanner(arr).then(res => {
        this.dialogFormVisible = false // 关闭对话款

        this.$message({
          message: '修改成功',
          type: 'success'
        })
        this.fetchData()
      })
    }
  }
}
</script>

<style lang="scss" scoped>

</style>
