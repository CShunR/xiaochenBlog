<template>
  <div class="app-container">
    <el-form :model="form" label-width="90px" class="resume-admin">
      <!-- 基础信息 -->
      <el-divider content-position="left">基础信息</el-divider>
      <el-row :gutter="20">
        <el-col :span="8">
          <el-form-item label="姓名">
            <el-input v-model="form.name" placeholder="姓名" />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="性别">
            <el-input v-model="form.gender" placeholder="性别" />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="年龄">
            <el-input v-model="form.age" placeholder="如：28岁" />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="工作年限">
            <el-input v-model="form.years" placeholder="如：半年经验" />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="电话">
            <el-input v-model="form.phone" placeholder="电话" />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="邮箱">
            <el-input v-model="form.email" placeholder="邮箱" />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="QQ">
            <el-input v-model="form.qq" placeholder="QQ" />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="微信">
            <el-input v-model="form.wechat" placeholder="微信" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-form-item label="头像">
        <Upload v-model="form.avatar" upload-title="简历头像" />
      </el-form-item>

      <!-- 技术栈 -->
      <el-divider content-position="left">技术栈</el-divider>
      <div v-for="(s, i) in form.skills" :key="'s' + i" class="block-item">
        <el-row :gutter="10">
          <el-col :span="6">
            <el-input v-model="s.label" placeholder="小标题，如：框架方面" />
          </el-col>
          <el-col :span="16">
            <el-input v-model="s.desc" type="textarea" :autosize="{ minRows: 1 }" placeholder="技术描述" />
          </el-col>
          <el-col :span="2">
            <el-button type="danger" icon="el-icon-delete" circle @click="removeItem('skills', i)" />
          </el-col>
        </el-row>
      </div>
      <el-button size="small" icon="el-icon-plus" @click="addSkill">添加技术栈</el-button>

      <!-- 实习经历 -->
      <el-divider content-position="left">实习经历</el-divider>
      <el-card v-for="(e, i) in form.experiences" :key="'e' + i" class="block-card">
        <el-row :gutter="10">
          <el-col :span="8">
            <el-input v-model="e.period" placeholder="时间段，如 2025.08 - 2026.11" />
          </el-col>
          <el-col :span="8">
            <el-input v-model="e.company" placeholder="公司名称" />
          </el-col>
          <el-col :span="7">
            <el-input v-model="e.role" placeholder="职位" />
          </el-col>
          <el-col :span="1">
            <el-button type="danger" icon="el-icon-delete" circle @click="removeItem('experiences', i)" />
          </el-col>
        </el-row>
        <el-input
          v-model="e.bulletsText"
          type="textarea"
          :autosize="{ minRows: 2 }"
          placeholder="工作内容，每行一条"
          style="margin-top: 10px"
        />
      </el-card>
      <el-button size="small" icon="el-icon-plus" @click="addExperience">添加工作经历</el-button>

      <!-- 项目经验 -->
      <el-divider content-position="left">项目经验</el-divider>
      <el-card v-for="(p, i) in form.projects" :key="'p' + i" class="block-card">
        <el-row :gutter="10">
          <el-col :span="10">
            <el-input v-model="p.title" placeholder="项目名称" />
          </el-col>
          <el-col :span="10">
            <el-input v-model="p.subtitle" placeholder="副标题，如：个人项目 ｜ Vue2 + Vuex" />
          </el-col>
          <el-col :span="3">
            <el-input v-model="p.link" placeholder="项目地址（可选）" />
          </el-col>
          <el-col :span="1">
            <el-button type="danger" icon="el-icon-delete" circle @click="removeItem('projects', i)" />
          </el-col>
        </el-row>
        <el-input
          v-model="p.bulletsText"
          type="textarea"
          :autosize="{ minRows: 2 }"
          placeholder="项目亮点，每行一条"
          style="margin-top: 10px"
        />
      </el-card>
      <el-button size="small" icon="el-icon-plus" @click="addProject">添加项目经验</el-button>

      <!-- 教育背景 -->
      <el-divider content-position="left">教育背景</el-divider>
      <div v-for="(ed, i) in form.education" :key="'ed' + i" class="block-item">
        <el-row :gutter="10">
          <el-col :span="10">
            <el-input v-model="ed.school" placeholder="学校名称" />
          </el-col>
          <el-col :span="12">
            <el-input v-model="ed.degree" placeholder="专业 / 学历，如：计算机应用（大专）" />
          </el-col>
          <el-col :span="2">
            <el-button type="danger" icon="el-icon-delete" circle @click="removeItem('education', i)" />
          </el-col>
        </el-row>
      </div>
      <el-button size="small" icon="el-icon-plus" @click="addEducation">添加教育背景</el-button>

      <!-- 自我评价 -->
      <el-divider content-position="left">自我评价</el-divider>
      <el-form-item label="自我评价">
        <el-input v-model="form.selfEvaluation" type="textarea" :autosize="{ minRows: 4 }" placeholder="自我评价" />
      </el-form-item>

      <el-divider />
      <el-button type="primary" :loading="saving" @click="save">保存简历</el-button>
      <el-button @click="fetchData">重置</el-button>
    </el-form>
  </div>
</template>

<script>
import Upload from '@/components/Upload'
import { getAbout, editAbout } from '@/api/about'

// 空简历结构，与后端 /api/about 返回字段保持一致
function emptyForm() {
  return {
    name: '', gender: '', age: '', years: '', phone: '',
    email: '', qq: '', wechat: '', avatar: '',
    selfEvaluation: '',
    skills: [],
    experiences: [],
    projects: [],
    education: []
  }
}

// 多行文本 -> 字符串数组（去空行）
function splitLines(text) {
  return (text || '').split('\n').map(s => s.trim()).filter(Boolean)
}

export default {
  components: { Upload },
  data() {
    return {
      form: emptyForm(),
      saving: false
    }
  },
  created() {
    this.fetchData()
  },
  methods: {
    async fetchData() {
      try {
        const res = await getAbout()
        const data = (res && res.data) || {}
        this.form = {
          ...emptyForm(),
          ...data,
          // bullets 数组转多行文本，便于 textarea 编辑
          experiences: (data.experiences || []).map(e => ({
            period: e.period || '',
            company: e.company || '',
            role: e.role || '',
            bulletsText: (e.bullets || []).join('\n')
          })),
          projects: (data.projects || []).map(p => ({
            title: p.title || '',
            subtitle: p.subtitle || '',
            link: p.link || '',
            bulletsText: (p.bullets || []).join('\n')
          }))
        }
      } catch (err) {
        this.$message.error('简历数据加载失败，请稍后重试')
        console.log('获取简历报错:', err)
      }
    },
    removeItem(key, index) {
      this.form[key].splice(index, 1)
    },
    addSkill() {
      this.form.skills.push({ label: '', desc: '' })
    },
    addExperience() {
      this.form.experiences.push({ period: '', company: '', role: '', bulletsText: '' })
    },
    addProject() {
      this.form.projects.push({ title: '', subtitle: '', link: '', bulletsText: '' })
    },
    addEducation() {
      this.form.education.push({ school: '', degree: '' })
    },
    // 组装提交体：bulletsText 还原为 bullets 数组，清洗空条目
    buildPayload() {
      const f = this.form
      return {
        name: f.name, gender: f.gender, age: f.age, years: f.years, phone: f.phone,
        email: f.email, qq: f.qq, wechat: f.wechat, avatar: f.avatar,
        selfEvaluation: f.selfEvaluation,
        skills: f.skills
          .map(s => ({ label: (s.label || '').trim(), desc: (s.desc || '').trim() }))
          .filter(s => s.label || s.desc),
        experiences: f.experiences
          .map(e => ({
            period: (e.period || '').trim(),
            company: (e.company || '').trim(),
            role: (e.role || '').trim(),
            bullets: splitLines(e.bulletsText)
          }))
          .filter(e => e.period || e.company || e.role || e.bullets.length),
        projects: f.projects
          .map(p => ({
            title: (p.title || '').trim(),
            subtitle: (p.subtitle || '').trim(),
            link: (p.link || '').trim(),
            bullets: splitLines(p.bulletsText)
          }))
          .filter(p => p.title || p.subtitle || p.bullets.length),
        education: f.education
          .map(ed => ({ school: (ed.school || '').trim(), degree: (ed.degree || '').trim() }))
          .filter(ed => ed.school || ed.degree)
      }
    },
    async save() {
      this.saving = true
      try {
        await editAbout(this.buildPayload())
        this.$message.success('简历保存成功')
        this.fetchData()
      } catch (err) {
        this.$message.error('保存失败，请稍后重试')
        console.log('保存简历报错:', err)
      } finally {
        this.saving = false
      }
    }
  }
}
</script>

<style scoped>
.block-item {
  margin-bottom: 12px;
}
.block-card {
  margin-bottom: 12px;
}
.resume-admin {
  max-width: 1000px;
}
</style>
