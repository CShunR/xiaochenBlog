import { loginApi, getInfoApi } from '@/api/user'
import { getToken, setToken, removeToken } from '@/utils/auth'
import { resetRouter } from '@/router'

const getDefaultState = () => {
  return {
    user: '' // 存储登录后的user
  }
}

const state = getDefaultState()

const mutations = {
  RESET_STATE: (state) => {
    Object.assign(state, getDefaultState())
  },
  SET_USER: (state, payload) => {
    state.user = payload
  }
}

const actions = {
  // user login
  login({ commit }, userInfo) {
    return new Promise((resolve, reject) => {
      loginApi(userInfo).then(res => {
        const { data } = res
        if (data) {
          commit('SET_USER', data)
          resolve()
        } else {
          // 说明data是空的
          reject(res)
        }
      }).catch(error => {
        reject(error)
      })
    })
  },

  // 恢复登录状态
  getInfo({ commit, state }) {
    return new Promise((resolve, reject) => {
      // {"code":401,"msg":"未登录，或登录已过期","data":null}  string 验证失败的请求

      // {code: 0, msg: '', data: {
      //  id: "6a67190436e51343c02d70a8"
      //  loginId: "admin"
      //  name: "超级管理员"
      // }}
      getInfoApi().then(res => {
        if (typeof res === 'string') {
          // 说明未登录或者登录已经过期
          res = JSON.parse(res)
          if (res.code == 401) {
            reject(res.msg)
          }
        } else {
          // 说明这个token 是ok的，将用户信息放入仓库
          commit('SET_USER', res.data)
          resolve()
        }
      })
    })
  },

  // 退出登录
  logout({ commit, state }) {
    return new Promise((resolve, reject) => {
      removeToken() // must remove  token  first
      resetRouter()
      commit('RESET_STATE')
      resolve()
    })
  },

  // remove token
  resetToken({ commit }) {
    console.log('遇到不知名bug,不知道在哪里运行了这里')
    return new Promise(resolve => {
      removeToken() // must remove  token  first
      commit('RESET_STATE')
      resolve()
    })
  }
}

export default {
  namespaced: true,
  state,
  mutations,
  actions
}
