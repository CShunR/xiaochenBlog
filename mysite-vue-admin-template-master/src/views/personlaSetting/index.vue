<template>
  <div class="app-container">
    <el-form
      ref="ruleForm"
      :model="adminInfo"
      :rules="setRules"
      label-width="100px"
      width="500px"
    >
      <el-form-item label="用户名">
        <el-input
          v-model="adminInfo.name"
          placeholder="请输入用户名"
        />
      </el-form-item>
      <el-form-item label="旧密码" prop="oldLoginPwd">
        <el-input
          v-model="adminInfo.oldLoginPwd"
          placeholder="请输入旧密码"
          type="password"
        />
      </el-form-item>

      <el-form-item label="新密码" prop="loginPwd">
        <el-input
          v-model="adminInfo.loginPwd"
          placeholder="请输入新密码"
          type="password"
        />
      </el-form-item>

      <el-form-item label="新密码确认" prop="loginPwdConfirm">
        <el-input
          v-model="adminInfo.loginPwdConfirm"
          placeholder="请确认新密码"
          type="password"
        />
      </el-form-item>

      <el-button
        type="primary"
        style="margin-top: 15px"
        @click="handleClick"
      >修改</el-button>
      <el-button
        type="danger"
        style="margin-top: 15px"
        @click="handleBack"
      >返回</el-button>
    </el-form>
  </div>
</template>

<script>
import { getInfoApi, setUser } from '@/api/user.js'
export default {
  data() {
    const validatePass2 = (rule, value, callback) => {
      if (value === '') {
        callback(new Error('请再次输入密码'))
      } else if (value !== this.adminInfo.loginPwd) {
        callback(new Error('俩次密码输入不一致！'))
      } else {
        callback()
      }
    }
    return {
      url: '',
      adminInfo: {
        id: '',
        loginId: '', // loginId
        name: '', // 用户名
        oldLoginPwd: '', // 旧密码
        loginPwd: '', // 新密码
        loginPwdConfirm: '' // 密码确认
      },
      setRules: {
        oldLoginPwd: [
          { required: true, trigger: 'blur', message: '请输入旧的密码' }
        ],
        loginPwd: [
          { required: true, trigger: 'blur', message: '请输入新的密码' }
        ],
        loginPwdConfirm: [
          { required: true, trigger: 'blur', message: '请再次输入新的密码' },
          { validator: validatePass2, trigger: 'blur' }
        ]
      }
    }
  },
  created() {
    // console.log()
    this.fetchData()
  },
  methods: {
    async fetchData() {
      try {
        const res = await getInfoApi()
        // console.log(res)
        if (res.data) {
          this.adminInfo = { ...res.data }
        }
      } catch (err) {
        console.log('personlaSetting', err)
      }
    },
    // 修改账号或者密码
    async handleClick() {
      if (this.adminInfo.name && this.adminInfo.oldLoginPwd && this.adminInfo.loginPwd) {
        try {
          const res = await setUser(this.adminInfo)
          // console.log(res,typeof res === 'string')
          if (typeof res === 'string') {
            // {"code":406,"msg":"旧密码不正确","data":null}
            const resp = JSON.parse(res)
            this.$message.error(resp.msg)
          } else {
            this.$message.success('修改密码成功！')
            this.$store.dispatch('user/logout').then(() => {
              const currentPath = this.$route.fullpath
              this.$router.push(`/login?redirect=${this.$route.fullPath}`)
            })
          }
        } catch (err) {
          console.log('setUser', err)
        }
      } else {
        // console.log(this.adminInfo.name ,this.adminInfo.oldLoginPwd ,this.adminInfo.loginPwd)
        this.$message.error('请填写所有内容！')
      }
    },
    // 返回首页
    handleBack() {
      this.$router.push('/')
    }
  }
}
</script>

<style scoped>
.app-container {
  width: 500px;
}
</style>
