<template>

  <div class="app-container">
    <!-- 搜索框 -->
    <div style="margin-top: 15px;">
      <el-input v-model="input" placeholder="请输入要添加的分类, 左边选择该分类的等级" class="input-with-select blogType-input">
        <el-select slot="prepend" v-model="select" placeholder="请选择">
          <el-option label="1" value="1" />
          <el-option label="2" value="2" />
          <el-option label="3" value="3" />
          <el-option label="4" value="4" />
          <el-option label="5" value="5" />
        </el-select>
      </el-input>
      <el-button slot="append" type="primary" icon="el-icon-search" style="margin-left: 10px;" @click="addBlogTypeHandle">添加</el-button>
    </div>
    <!-- 表格 -->
    <el-table :data="data" stripe style="width: 100%">
      <el-table-column label="序号" align="center">
        <template slot-scope="scope">{{ scope.$index + 1 }}</template>
      </el-table-column>
      <el-table-column prop="title" label="博客类别" align="center">
        <template slot-scope="scope">{{ scope.row.name }}</template>
      </el-table-column>
      <el-table-column prop="title" label="文章数量" align="center">
        <template slot-scope="scope">{{ scope.row.articleCount }}</template>
      </el-table-column>

      <el-table-column label="操作" align="center" width="150">
        <template slot-scope="scope">
          <!-- 编辑 -->
          <el-tooltip class="item" effect="dark" content="编辑" placement="top" :hide-after="2000">
            <el-button type="primary" icon="el-icon-edit" circle size="mini" @click="editTypeHandle(scope.row)" />
          </el-tooltip>
          <!-- 删除 -->
          <el-tooltip class="item" effect="dark" content="删除" placement="top" :hide-after="2000">
            <el-button type="danger" icon="el-icon-delete" circle size="mini" @click="deleteTypeHandle(scope.row)" />
          </el-tooltip>
        </template>
      </el-table-column>
    </el-table>
    <!-- 弹出框 -->
    <el-dialog title="请编辑分类信息" :visible.sync="dialogFormVisible" top="5vh">
      <el-form slot="" :model="form">
        <el-form-item label="分类名称">
          <el-input v-model="form.name" />
        </el-form-item>
        <el-form-item label="排序等级">
          <el-select v-model="form.order" placeholder="请选择排序等级">
            <el-option label="1" value="1" />
            <el-option label="2" value="2" />
            <el-option label="3" value="3" />
            <el-option label="4" value="4" />
            <el-option label="5" value="5" />
          </el-select>
        </el-form-item>

      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取 消</el-button>
        <el-button type="primary" @click="editTypeConfirm">确 定</el-button>
      </div>

    </el-dialog>
  </div>

</template>

<script>
import { getBlogType, addBlogType, deleteBlogType, findOneBlogType, updateOneBlogType } from '@/api/blogType.js'
export default {
  data() {
    return {
      input: '',
      select: 1,
      listLoading: false,

      data: [],
      form: {
        name: '',
        order: ''
      },
      dialogFormVisible: false
    }
  },
  created() {
    this.fetchData()
  },
  methods: {
    addBlogTypeHandle() {
      if (this.input === '') {
        this.$message({
          message: '请输入要添加的分类',
          type: 'warning'
        })
        return
      }
      const data = {
        name: this.input,
        order: this.select
      }
      addBlogType(data).then(res => {
        console.log(res)
        if (!res.msg) {
          this.$message({
            message: '添加成功',
            type: 'success'
          })
          this.fetchData()
          this.input = ''
          this.select = 1
        } else {
          this.$message({
            message: res.msg,
            type: 'error'
          })
        }
      })
    },
    fetchData() {
      this.listLoading = true
      getBlogType().then(res => {
        // console.log(res);
        this.data = res.data
        this.listLoading = false
      })
    },
    // 编辑文章分类,弹出修改跨
    editTypeHandle(row) {
      this.form = { ...row }
      findOneBlogType(row.id).then(res => {
        this.form = res.data
      })
      this.dialogFormVisible = true
    },
    // 删除文章分类
    deleteTypeHandle({ id }) {
      this.$confirm('删除该文章分类后，该分类下面的所有文章将变为未分类, 是否继续?', '是否删除此篇文章分类', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        deleteBlogType(id).then(() => {
          this.fetchData()
          this.$message({
            type: 'success',
            message: '删除成功!'
          })
        })
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消删除'
        })
      })
    },
    // 确认编辑文章分类
    editTypeConfirm() {
      console.log(this.form)
      updateOneBlogType({
        id: this.form.id,
        data: this.form
      }).then(res => {
        console.log(res)
        this.fetchData()
        this.$message.success('更新分类成功')
        this.dialogFormVisible = false
      })
    }

  }
}
</script>

<style scoped>
.blogType-input{
  width: 400px;
  margin-bottom: 20px;
}
</style>
