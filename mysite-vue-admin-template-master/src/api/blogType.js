import request from '@/utils/request'

// 查看文章分类接口
export function getBlogType() {
  return request({
    url: '/api/blogtype',
    method: 'get'
  })
}

// 添加文章分类接口
export function addBlogType(data) {
  return request({
    url: '/api/blogtype',
    method: 'post',
    data
  })
}
// 删除文章分类接口
export function deleteBlogType(id) {
  return request({
    url: `/api/blogtype/${id}`,
    method: 'delete'
  })
}

// 查找某个文章分类接口
export function findOneBlogType(id) {
  return request({
    url: `/api/blogtype/${id}`,
    method: 'get'
  })
}

// 编辑文章分类接口
export function updateOneBlogType(editInfo) {
  return request({
    url: `/api/blogtype/${editInfo.id}`,
    method: 'put',
    data: editInfo.data
  })
}
