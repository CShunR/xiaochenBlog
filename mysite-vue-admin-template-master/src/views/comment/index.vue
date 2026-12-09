<template>
  <div class="app-container">
    <!-- 表格数据 -->
    <el-table
      v-loading="listLoading"
      element-loading-text="数据正在加载中"
      highlight-current-row
      :data="tableData"
      fit
      border
    >
      <el-table-column
        label="序号"
        width="120"
        align="center"
      >
        <template slot-scope="scope">{{ scope.$index + (page - 1)*limit +1 }}</template>
      </el-table-column>
      <el-table-column
        label="头像"
        width="120"
        align="center"
      >
        <template slot-scope="scope"><el-image :src="scope.row.avatar" fit="cover" />
        </template>
      </el-table-column>
      <el-table-column
        label="昵称"
        width="120"
        align="center"
      >
        <template slot-scope="scope">{{ scope.row.nickname }}</template>
      </el-table-column>
      <el-table-column
        label="评论的文章"
        align="center"
        width="120"
      >
        <template slot-scope="scope">{{ scope.row.blog.title }}</template>
      </el-table-column>
      <el-table-column
        label="评论的内容"
        align="center"
      >
        <template slot-scope="scope">{{ scope.row.content }}</template>
      </el-table-column>
      <el-table-column
        label="评论的日期"
        align="center"
      >
        <template slot-scope="scope">{{ formatDate(scope.row.createDate) }}</template>
      </el-table-column>
      <el-table-column label="操作" align="center" width="120">
        <template slot-scope="scope">
          <el-tooltip class="item" effect="dark" content="删除" placement="top" :hide-after="2000">
            <el-button type="danger" icon="el-icon-delete" circle size="mini" @click="deleteCommentHandle(scope.row)" />
          </el-tooltip>
        </template>
      </el-table-column>
    </el-table>
    <!-- 分页 -->
    <el-pagination
      style="margin-top: 30px"
      background
      :page-size="limit"
      :page-sizes="[5, 10, 15, 20]"
      layout="prev, pager, next, total, ->,sizes, jumper"
      :total="totalData"
      :current-page.sync="pagerCurrentPage"
      @size-change="sizeChangeHandle"
      @current-change="currentChangeHandle"
      @prev-click="prevClickHandle"
      @next-click="nextClickHandle"
    />
  </div>
</template>

<script>
import { getComment, deleteComment } from '@/api/comment'
import { formatDate } from '@/utils/tools'
export default {
  data() {
    return {
      tableData: [], // 存储数据的地方
      listLoading: false,

      page: 1, // 默认页码,动态变化
      limit: 5, // 页面显示的数据条数

      totalData: 0, // 总数据数量
      totalPage: 0, // 页面总页码数
      pagerCurrentPage: 1 // 将分页组件重新返回第一页
    }
  },
  created() {
    this.fetchData()
  },
  methods: {
    async fetchData() {
      this.listLoading = true
      try {
        const res = await getComment(this.page, this.limit)
        const resData = res.data || {}
        // 兜底:如果rows不存在直接赋值空数组
        this.tableData = Array.isArray(resData.rows) ? resData.rows : []

        // 总数赋值兜底装数字

        this.totalData = Number(resData.total) || 0
        this.totalPage = Math.ceil(this.totalData / this.limit) // 总页数

        // 页码判断边界防止无线递归
        // 如果当前页码大于总页数，则将当前页码设置为总页数，并重新获取数据。兼容删除数据后，当前页码大于总页数的情况。
        if (this.page > this.totalPage && this.totalPage > 0) {
          this.page = this.totalPage
          // 避免重复递归调用,加判断
          if (this.totalPage !== 0) {
            this.fetchData()
          }
        }
      } catch (err) {
        console.log('获取评论失败', err)
        this.tableData = []
        this.totalData = 0
      } finally {
        this.listLoading = false
      }
    },
    formatDate,
    // 删除评论
    deleteCommentHandle(row) {
      this.$confirm('确定删除评论码?删除后不可恢复', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        deleteComment(row.id).then(() => {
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
    sizeChangeHandle(pageNum) {
      this.limit = parseInt(pageNum)
      this.page = 1 // 每页显示条数改变时，当前页码设置为第一页
      this.pagerCurrentPage = 1 // 将分页组件重新返回第一页
      this.fetchData()
    },
    currentChangeHandle(pageNum) {
      this.page = parseInt(pageNum)
      this.pagerCurrentPage = this.page
      this.fetchData()
    },
    prevClickHandle() {
      this.page -= 1
    },

    nextClickHandle() {
      this.page += 1
    }
  }
}
</script >

<style scoped>

</style>
