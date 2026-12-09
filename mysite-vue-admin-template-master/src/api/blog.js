import request from '@/utils/request'

// 获取文章
export function findBlog(page = 1, limit = 10, data) {
  return request({
    url: '/api/blog',
    method: 'get',
    params: {
      page,
      limit,
      ...data
    }
  })
}
// 删除文章
export function deleteBlog(id) {
  return request({
    url: `/api/blog/${id}`,
    method: 'delete'
  })
}

// 添加文章

export function addBlog(data) {
  return request({
    url: '/api/blog',
    method: 'post',
    data
  })
}

/**
 * //编辑文章，到时候调用接口的时候需要传递一个对象
 * @param {Object} blogInfo   修改文章的所有内容
 * @returns
 * blogInfo.id 要修改文章的id
 */
export function editBlog(blogInfo) {
  return request({
    url: `/api/blog/${blogInfo.id}`,
    method: 'put',
    data: blogInfo.data
  })
}
// 根据id查找某一篇文章
export function findOneBlog(id) {
  return request({
    url: `/api/blog/${id}`,
    method: 'get'
  })
}
