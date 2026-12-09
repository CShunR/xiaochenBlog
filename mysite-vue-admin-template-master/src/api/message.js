// 向服务器获取  首页标语大图
import request from '@/utils/request'

// 获取评论
export function getMessage(page = 1, limit = 10) {
  return request({
    url: '/api/message',
    method: 'GET',
    params: {
      page,
      limit
    }
  })
}
// 删除评论
export function deleteMessage(id) {
  return request({
    url: `/api/message/${id}`,
    method: 'delete'
  })
}
