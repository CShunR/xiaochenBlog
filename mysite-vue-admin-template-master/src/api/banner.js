// 向服务器获取  首页标语大图
import request from '@/utils/request'

export function getBanner() {
  return request({
    url: '/api/banner',
    method: 'get'
  })
}
// 设置首页标语
export function setBanner(data) {
  return request({
    url: '/api/banner',
    method: 'post',
    data
  })
}
