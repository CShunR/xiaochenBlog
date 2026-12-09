<template>
  <div class="app-container">
    <!-- 表单数据 -->
    <el-table
      v-loading="listLoading"
      :data="tableData"
      element-loading-text="加载数据中"
      fit
      highlight-current-row
      class="container"
    >
      <el-table-column align="center" label="序号" width="60">
        <template slot-scope="scope">
          {{ scope.$index +1 }}
        </template>
      </el-table-column>
      <el-table-column align="center" label="项目名称" width="150">
        <template slot-scope="scope">
          <a :href="scope.row.url" target="_blank" class="proName">{{ scope.row.name }}</a>
        </template>
      </el-table-column>
      <el-table-column label="项目描述" align="center">
        <template slot-scope="scope">
          {{ scope.row.description.toString() }}
        </template>
      </el-table-column>
      <el-table-column label="预览图" width="150" align="center">
        <template slot-scope="scope">
          <el-image :src="scope.row.thumb" class="imageSize" :preview-src-list="srcList" />
        </template>
      </el-table-column>

      <el-table-column label="操作" align="center" width="150">
        <template slot-scope="scope">
          <!-- github -->
          <el-tooltip class="item" effect="dark" content="github" placement="top" :hide-after="2000">
            <el-button class="github" icon="iconfont icon-github" circle size="mini" @click="githubProjectHandle(scope.row)" />
          </el-tooltip>
          <!-- 编辑 -->
          <el-tooltip class="item" effect="dark" content="编辑" placement="top" :hide-after="2000">
            <el-button type="primary" icon="el-icon-edit" circle size="mini" @click="editProjectHandle(scope.row)" />
          </el-tooltip>
          <!-- 删除 -->
          <el-tooltip class="item" effect="dark" content="删除" placement="top" :hide-after="2000">
            <el-button type="danger" icon="el-icon-delete" circle size="mini" @click="deleteProjectHandle(scope.row)" />
          </el-tooltip>
        </template>
      </el-table-column>
    </el-table>
    <!-- 编辑对话框 -->
    <el-dialog
      title="请编辑该项目信息"
      fullscreen
      :visible.sync="dialogFormVisible"
    >
      <el-form :model="form">
        <el-form-item label="项目名称">
          <el-input v-model="form.name" />
        </el-form-item>

        <el-form-item label="项目描述(每一项描述以逗号分隔)">
          <el-input v-model="form.description" />
        </el-form-item>

        <el-form-item label="项目地址">
          <el-input v-model="form.url" />
        </el-form-item>

        <el-form-item label="GitHub地址">
          <el-input v-model="form.github" />
        </el-form-item>
        <el-form-item label="预览图" class="item-thumb">
          <Upload v-model="form.thumb" />
        </el-form-item>
        <!-- 项目等级 -->
        <el-form-item label="排序等级">
          <el-select v-model="form.order" placeholder="分类等级">
            <el-option value="1">1</el-option>
            <el-option value="2">2</el-option>
            <el-option value="3">3</el-option>
            <el-option value="4">4</el-option>
            <el-option value="5">5</el-option>
          </el-select>
        </el-form-item>
      </el-form>
      <!-- 确认和取消按钮 -->
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="confirmEditProjectHandle">确定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { getProject, setProject, delProject } from '@/api/project'
import Upload from '@/components/Upload'
export default {
  components: {
    Upload
  },
  data() {
    return {
      tableData: [], // 存储数据
      listLoading: false,
      srcList: [], // 图片点击放大的数组
      dialogFormVisible: false, // 控制编辑表单的显示与隐藏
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
  created() {
    this.fetchData()
    this.server_URL = this.$store.state.server_URL
  },
  methods: {
    fetchData() {
      this.listLoading = true
      getProject().then(res => {
        // console.log(res.data)
        this.tableData = res.data
        for (const item of this.tableData) {
          this.srcList.push(item.thumb)
        }
        this.listLoading = false
      })
    },
    // 编辑
    editProjectHandle({ description, ...newInfo }) {
      this.dialogFormVisible = true
      const obj = {
        ...newInfo,
        description: description.join(',')
      }
      this.form = obj
    },
    // 删除
    deleteProjectHandle(info) {
      // console.log(info)
      this.$confirm('此操作将永久删除该项目, 是否继续?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        delProject(info.id).then(() => {
          this.$message({
            type: 'success',
            message: '删除成功!'
          })
        })
        this.fetchData()
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消删除'
        })
      })
    },
    // github
    githubProjectHandle(info) {
      window.open(info.github)
    },
    // 确认修改
    confirmEditProjectHandle() {
      // console.log(this.form)
      // 防止用户输入的description是中文的逗号，需要把中文逗号全部转换成英文的逗号。然后以逗号为分割转换成数组
      const newDescription = this.form.description.replace(/，/g, ',').split(',')
      const newOrderString = parseInt(this.form.order)
      const obj = {
        ...this.form,
        description: newDescription,
        order: newOrderString
      }
      setProject(obj.id, obj).then(() => {
        this.dialogFormVisible = false
        this.fetchData()
        this.$message({
          type: 'success',
          message: '修改成功!'
        })
      })
    }
  }
}
</script>

<style scoped>
.proName:hover{

  color: rgb(163, 163, 163);
}
.imageSize{
  height: 80px;
}
.github{
  background: rgb(163, 163, 163);
  border: none;
}
.item-thumb{
  display: flex;
}
</style>
