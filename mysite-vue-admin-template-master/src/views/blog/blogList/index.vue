<template>
  <div class="blog-List-container app-container">
    <!-- 数据表格    -->
    <el-table :data="data" stripe style="width: 100%">
      <el-table-column label="序号" width="60" align="center">
        <template slot-scope="scope">{{ scope.$index + (currentPage - 1) * eachPage + 1 }}</template>
      </el-table-column>
      <el-table-column label="文章名称" width="150" align="center">
        <template slot-scope="scope">
          <el-popover
            placement="top-start"
            title="博客预览图"
            width="200"
            trigger="hover"
          >
            <el-image style="width:200px" :src="scope.row.thumb" fit="contain" :preview-src-list="srcList" />
            <a slot="reference" href="#" target="_blank" @click.prevent="goToTitleHandle(scope.row)">{{ scope.row.title }}</a>
          </el-popover>

        </template>
      </el-table-column>
      <el-table-column label="文章描述" width="150" align="center">
        <template slot-scope="scope">{{ scope.row.description }}</template>
      </el-table-column>
      <el-table-column label="浏览数" width="150" align="center">
        <template slot-scope="scope">{{ scope.row.scanNumber }}</template>
      </el-table-column>
      <el-table-column label="评论量" width="150" align="center">
        <template slot-scope="scope">{{ scope.row.commentNumber }}</template>
      </el-table-column>
      <el-table-column label="所属分类" width="150" align="center">
        <template slot-scope="scope">{{
          scope.row.category === null ? '未分类':scope.row.category.name
        }}</template>
      </el-table-column>
      <el-table-column label="创建日期" align="center">
        <template slot-scope="scope">{{ scope.row.createDate }}</template>
      </el-table-column>

      <el-table-column label="操作" align="center" width="150">
        <template slot-scope="scope">
          <el-tooltip class="item" effect="dark" content="编辑" placement="top" :hide-after="2000">
            <el-button type="primary" icon="el-icon-edit" circle size="mini" @click="editBlogHandle(scope.row)" />

          </el-tooltip>
          <el-tooltip class="item" effect="dark" content="删除" placement="top" :hide-after="2000">
            <el-button type="danger" icon="el-icon-delete" circle size="mini" @click="deleteBlogHandle(scope.row)" />
          </el-tooltip>
        </template>
      </el-table-column>
    </el-table>
    <!-- 分页 -->
    <el-pagination
      style="margin-top: 30px"
      background
      :page-size="eachPage"
      :page-sizes="[5, 10, 15, 20]"
      layout="prev, pager, next, total, ->,sizes, jumper"
      :total="count"
      :current-page.sync="pagerCurrentPage"
      @size-change="sizeChangeHandle"
      @current-change="curentChangeHandle"
      @prev-click="prevClickHandle"
      @next-click="nextClickHandle"
    />
  </div>
</template>

<script>
import { findBlog, deleteBlog } from '@/api/blog.js'
import { formatDate } from '@/utils/tools.js'
export default {
  data() {
    return {
      data: [], // 存储数据详情
      srcList: [], // 预览图图片地址

      eachPage: 5, // 每页显示条数
      currentPage: 1, // 当前页码，默认进来第一页

      totalPage: 0, // 总页数  count/eachPage
      count: 0, // 数据总数量 个数

      pagerCurrentPage: 1 // 分页栏当前页码    /将分页组件重新返回第一页
    }
  },
  created() {
    this.fetchData()
    this.server_URL = this.$store.state.server_URL
    this.frontEnd_URL = this.$store.state.frontEnd_URL
  },
  methods: {
    // 编辑文章数据
    editBlogHandle(bolgInfo) {
      this.$router.push({ path: `/editBlog/${bolgInfo.id}` })
    },
    fetchData() {
      // 每次请求先清空旧的图片
      this.srcList = []

      findBlog(this.currentPage, this.eachPage).then(({ data }) => {
        this.data = data.rows
        for (const item of this.data) {
          item.createDate = formatDate(item.createDate)
          item.thumb = this.server_URL + item.thumb
          this.srcList.push(item.thumb)
        }
        // console.log(this.data);

        this.count = data.total // 数据总条数
        this.totalPage = Math.ceil(this.count / this.eachPage) // 总页数

        // 如果当前页码大于总页数，则将当前页码设置为总页数，并重新获取数据。兼容删除数据后，当前页码大于总页数的情况。
        if (this.currentPage > this.totalPage) {
          this.currentPage = this.totalPage
          this.fetchData()
        }
      })
    },
    // 跳转到具体的文章地址
    goToTitleHandle(bolgInfo) {
      console.log(bolgInfo)

      // this.$router.push(`/aricle?id=${bolgInfo.id}`)
      window.open(`${this.frontEnd_URL}/aricle?id=${bolgInfo.id}`)
      // this.$router.push({path: '/blog/blogDetail', query: {id: bolgInfo.id}});
    },
    // 删除数据
    deleteBlogHandle(bolgInfo) {
      this.$confirm('删除该文章的评论一并删除, 是否继续?', '是否删除此篇文章', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        deleteBlog(bolgInfo.id).then(() => {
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

      // console.log(bolgInfo);
    },
    sizeChangeHandle(pageNum) {
      this.eachPage = parseInt(pageNum)
      this.pagerCurrentPage = 1 // 将分页组件重新返回第一页
      this.currentPage = 1 // 每页显示条数改变时，当前页码设置为第一页
      this.fetchData()
    },
    curentChangeHandle(pageNum) {
      this.currentPage = parseInt(pageNum)
      this.pagerCurrentPage = this.currentChange
      this.fetchData()
    },
    prevClickHandle() {
      this.currentPage -= 1
    },
    nextClickHandle() {
      this.currentPage += 1
    }
  }
}
</script>

<style lang="less" scoped>

</style>
