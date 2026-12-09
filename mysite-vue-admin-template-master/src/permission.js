import router from './router'
import store from './store'
import { Message } from 'element-ui'
import NProgress from 'nprogress' // progress bar
import 'nprogress/nprogress.css' // progress bar style
import { getToken } from '@/utils/auth' // get token from cookie
import getPageTitle from '@/utils/get-page-title'

NProgress.configure({ showSpinner: false }) // NProgress Configuration

router.beforeEach(async(to, from, next) => {
  // start progress bar
  NProgress.start()

  // set page title
  document.title = getPageTitle(to.meta.title)

  // determine whether the user has logged in
  // const hasToken = getToken()
  const hasGetUserInfo = store.getters.user

  if (to.meta.auth) { // 说明页面需要鉴权
    if (hasGetUserInfo) {
      // 本地仓库有用户信息,就是登录过了，直接进
      next()
    } else {
      // 没有本地用户信息，，查看是否有token
      const hasToken = localStorage.getItem('adminToken')

      if (hasToken) {
        // 有Token 还需要验证它的有效性
        try {
          await store.dispatch('user/getInfo')
          next()
        } catch (error) {
          await store.dispatch('user/resetToken')
          Message.error('登录已过期！请重新登录！')
          next({ path: `/login?redirect=${to.path}` })
          NProgress.done()
        }
      } else {
        // 需要重新登录
        next({ path: `/login?redirect=${to.path}` })
        NProgress.done()
      }
    }
  } else { // 说明页面不需要鉴权
    if (to.path === '/login' && hasGetUserInfo) {
      // 说明你现在是在登录状态下，要去login页面，我们将导航到首页
      next({ path: '/' })
    } else {
      next()
    }
    NProgress.done()
  }
})

router.afterEach(() => {
  // finish progress bar
  NProgress.done()
})
