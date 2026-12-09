<template>
  <div class="about-container" v-loading="loading">
    <!-- 导出工具条：置于简历卡片外部 -->
    <div class="resume-tools">
      <button class="tool-btn" @click="locked ? openUnlock() : lockView()">
        {{ locked ? "🔓 输入密码查看" : "🔒 锁定信息" }}
      </button>
      <button class="tool-btn" @click="exportPdf">导出 PDF</button>
    </div>
    <div class="resume-card" ref="card">
      <!-- 头部：姓名 + 单列带图标信息 + 方形卡通头像 -->
      <header class="resume-header">
        <div class="header-main">
          <h1 class="name">{{ locked ? "🔒 已隐藏" : data.name || "未设置姓名" }}</h1>
          <ul class="info-grid" v-if="!locked">
            <li v-for="item in infoList" :key="item.icon" class="info-item">
              <span class="info-icon">
                <!-- 图标库已覆盖的用 iconfont，其余回退内联 SVG -->
                <Icon v-if="iconTypeMap[item.icon]" :type="iconTypeMap[item.icon]" />
                <svg v-else viewBox="0 0 24 24" aria-hidden="true">
                  <path :d="infoIcons[item.icon]" />
                </svg>
              </span>
              <span class="info-label">{{ item.label }} ：</span>
              <span class="info-value">{{ item.value || "-" }}</span>
            </li>
          </ul>
          <div class="locked-tip" v-else>
            <span>🔒 姓名、联系方式等敏感信息已隐藏</span>
            <button class="tool-btn" @click="openUnlock">输入密码查看</button>
          </div>
        </div>
        <div class="avatar">
          <img v-if="data.avatar" :src="data.avatar" alt="头像" />
          <!-- SVG 复刻：西装、白衬衫、红领带、黑框眼镜男士 -->
          <svg v-else viewBox="0 0 100 100" aria-hidden="true">
            <rect width="100" height="100" fill="#ffffff" />
            <path d="M14 100 Q19 72 50 70 Q81 72 86 100 Z" fill="#3b3f4a" />
            <path d="M42 72 L50 85 L58 72 L50 70 Z" fill="#ffffff" />
            <path d="M48 77 L52 77 L53.5 92 L50 100 L46.5 92 Z" fill="#c0392b" />
            <rect x="44" y="59" width="12" height="13" fill="#e8b88f" />
            <ellipse cx="50" cy="44" rx="20" ry="22" fill="#f2c9a0" />
            <path d="M30 43 Q27 21 50 19 Q73 21 70 43 Q66 30 50 29 Q34 30 30 43 Z" fill="#4a3527" />
            <circle cx="41" cy="44" r="7" fill="none" stroke="#222222" stroke-width="1.6" />
            <circle cx="59" cy="44" r="7" fill="none" stroke="#222222" stroke-width="1.6" />
            <line x1="48" y1="44" x2="52" y2="44" stroke="#222222" stroke-width="1.6" />
            <circle cx="41" cy="44" r="1.8" fill="#222222" />
            <circle cx="59" cy="44" r="1.8" fill="#222222" />
          </svg>
        </div>
        <!-- 头部与正文之间的弧线过渡（左低右高） -->
        <svg class="header-curve" viewBox="0 0 860 36" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 30 Q430 34 860 6 L860 36 L0 36 Z" fill="#ffffff" />
        </svg>
      </header>

      <div class="resume-body">
        <!-- 技术栈 -->
        <section class="section">
          <h2 class="section-title">
            <span class="title-icon"><svg viewBox="0 0 24 24"><path :d="icons.skill" /></svg></span>
            技术栈
          </h2>
          <ul class="skill-list">
            <li v-for="(skill, i) in data.skills || []" :key="i" class="skill-item">
              <span class="skill-label">{{ skill.label }}：</span>
              <span class="skill-desc">{{ skill.desc }}</span>
            </li>
          </ul>
        </section>

        <!-- 项目经验 -->
        <section class="section">
          <h2 class="section-title">
            <span class="title-icon"><svg viewBox="0 0 24 24"><path :d="icons.project" /></svg></span>
            项目经验
          </h2>
          <div v-for="(proj, i) in data.projects || []" :key="i" class="proj-item">
            <div class="proj-title-row">
              <span class="proj-title">{{ proj.title }}</span>
            </div>
            <div class="proj-subtitle">{{ proj.subtitle }}</div>
            <ul class="bullet-list dash">
              <li v-for="(b, j) in proj.bullets || []" :key="j">{{ b }}</li>
            </ul>
            <a v-if="proj.link" class="proj-link" :href="proj.link" target="_blank" rel="noopener">项目地址：{{ proj.link }}</a>
          </div>
        </section>

        <!-- 自我评价 -->
        <section class="section">
          <h2 class="section-title">
            <span class="title-icon"><svg viewBox="0 0 24 24"><path :d="icons.eval" /></svg></span>
            自我评价
          </h2>
          <p class="eval-text">{{ data.selfEvaluation }}</p>
        </section>

        <!-- 工作经历 -->
        <section class="section">
          <h2 class="section-title">
            <span class="title-icon"><svg viewBox="0 0 24 24"><path :d="icons.work" /></svg></span>
            工作经历
          </h2>
          <div v-if="locked" class="section-locked">
            🔒 工作经历已隐藏，<a class="unlock-link" @click="openUnlock">输入密码查看</a>
          </div>
          <template v-else>
            <div v-for="(exp, i) in data.experiences || []" :key="i" class="exp-item">
              <div class="exp-head">
                <span class="exp-period">{{ exp.period }}</span>
                <span class="exp-company">{{ exp.company }}</span>
                <span class="exp-role">{{ exp.role }}</span>
              </div>
              <ul class="bullet-list">
                <li v-for="(b, j) in exp.bullets || []" :key="j">{{ b }}</li>
              </ul>
            </div>
          </template>
        </section>

        <!-- 教育背景 -->
        <section class="section">
          <h2 class="section-title">
            <span class="title-icon"><svg viewBox="0 0 24 24"><path :d="icons.edu" /></svg></span>
            教育背景
          </h2>
          <div v-if="locked" class="section-locked">
            🔒 教育背景已隐藏，<a class="unlock-link" @click="openUnlock">输入密码查看</a>
          </div>
          <template v-else>
            <ul class="edu-list">
              <li v-for="(edu, i) in data.education || []" :key="i" class="edu-item">
                <span class="edu-school">{{ edu.school }}</span>
                <span class="edu-degree">{{ edu.degree }}</span>
              </li>
            </ul>
          </template>
        </section>
      </div>
    </div>

    <!-- 密码解锁弹窗 -->
    <div class="unlock-mask" v-if="showUnlock" @click.self="closeUnlock">
      <div class="unlock-box">
        <h3 class="unlock-title">查看完整简历</h3>
        <p class="unlock-desc">
          姓名、联系方式、工作经历与教育背景已隐藏，请输入查看密码。
        </p>
        <input
          class="unlock-input"
          type="password"
          v-model="password"
          placeholder="请输入查看密码"
          @keyup.enter="confirmUnlock"
        />
        <div class="unlock-actions">
          <button class="tool-btn" @click="closeUnlock">取消</button>
          <button
            class="tool-btn primary"
            :disabled="unlocking"
            @click="confirmUnlock"
          >
            {{ unlocking ? "验证中…" : "确认解锁" }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState } from "vuex";
import Icon from "@/components/Icon";

// 板块标题图标（内联 SVG，24 视图框，白色填充）
const ICONS = {
  skill: "M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z",
  work: "M10 2h4a2 2 0 0 1 2 2v2h4a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4V4a2 2 0 0 1 2-2zm-3 9h10v2H7v-2z",
  project: "M10 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-8l-2-2z",
  eval: "M20 2H4a2 2 0 0 0-2 2v18l4-4h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2z",
  edu: "M12 3 1 9l11 6 9-4.91V17h2V9L12 3zm0 13.54L4.46 12 12 8.46 19.54 12 12 16.54z",
};

// 头部联系方式图标（白色填充线性/面性图标）
const INFO_ICONS = {
  age: "M19 4h-1V2h-2v2H8V2H6v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 16H5V10h14v10zM7 12h4v4H7v-4z",
  gender: "M8.5 3a5 5 0 0 0-3.16 8.9l-1.6 1.6 1.41 1.41 1.6-1.6A5 5 0 1 0 8.5 3zm0 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6zm5.66-1.76h3.15v3.15l-2.12-2.12-1.03 1.03-2.12-2.12 1.03-1.04z",
  years: "M10 2h4a2 2 0 0 1 2 2v2h4a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4V4a2 2 0 0 1 2-2zm-3 9h10v2H7v-2z",
  phone: "M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24 11.36 11.36 0 0 0 3.57.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2z",
  mail: "M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z",
  wechat: "M8.5 4C4.91 4 2 6.46 2 9.5c0 1.74.97 3.28 2.48 4.26l-.62 1.96 2.15-1.14c.53.15 1.09.25 1.69.27a5.6 5.6 0 0 1-.2-1.42c0-3.04 2.92-5.5 6.5-5.5.24 0 .47.01.7.03C14.57 5.8 11.8 4 8.5 4zm-2 3a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm5 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2zM15.5 10c-3.04 0-5.5 2.02-5.5 4.5S12.46 19 15.5 19c.55 0 1.08-.08 1.57-.22l1.93 1.02-.56-1.77A4.36 4.36 0 0 0 19.5 14.5c0-2.48-2.46-4.5-4-4.5zm-1.5 2.5a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8zm3 0a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8z",
};

export default {
  components: { Icon },
  computed: {
    ...mapState("about", ["loading", "data"]),
    // 后端返回 locked=true 时，姓名/联系方式/工作经历/教育背景渲染为锁定占位
    locked() {
      return this.data && this.data.locked === true;
    },
    // 头部联系方式中可由图标库覆盖的字段：infoList 键 -> Icon type
    iconTypeMap() {
      return { mail: "mail", qq: "qq", wechat: "weixin", gender: "gender", phone: "phone", years: "years" };
    },
    icons() {
      return ICONS;
    },
    infoIcons() {
      return INFO_ICONS;
    },
    // 头部两列信息：按「左/右」交错排列，grid 自动成行对齐
    infoList() {
      const d = this.data || {};
      return [
        { icon: "age", label: "年 龄", value: d.age },
        { icon: "gender", label: "性 别", value: d.gender },
        { icon: "years", label: "工作年限", value: d.years },
        { icon: "phone", label: "电 话", value: d.phone },
        { icon: "mail", label: "邮 箱", value: d.email },
        { icon: "qq", label: "Q Q", value: d.qq },
        { icon: "wechat", label: "微 信", value: d.wechat },
      ];
    },
  },
  data() {
    return {
      showUnlock: false,
      password: "",
      unlocking: false,
    };
  },
  created() {
    this.$store.dispatch("about/fetchAbout");
  },
  methods: {
    // 导出 PDF：调起浏览器打印，选择“另存为 PDF”
    exportPdf() {
      window.print();
    },
    openUnlock() {
      this.password = "";
      this.showUnlock = true;
    },
    closeUnlock() {
      if (this.unlocking) return; // 验证中不允许关闭，避免状态错乱
      this.showUnlock = false;
      this.password = "";
    },
    async confirmUnlock() {
      if (this.unlocking) return;
      if (!this.password) {
        this.$message && this.$message.error("请输入查看密码");
        return;
      }
      this.unlocking = true;
      // 成功返回 true 并已刷新明文；失败由请求拦截器弹出“密码错误”，弹窗保留
      const ok = await this.$store.dispatch("about/unlock", this.password);
      this.unlocking = false;
      if (ok) {
        this.showUnlock = false;
        this.password = "";
      }
    },
    lockView() {
      this.$store.dispatch("about/lock");
    },
  },
};
</script>

<style lang="less" scoped>
@import "~@/styles/var.less";

// 参考源码（全民简历）主题蓝
@theme-blue: #3978a3;

.about-container {
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  padding: 20px;
  overflow-y: auto;
  scroll-behavior: smooth;
}

.resume-card {
  max-width: 820px;
  margin: 0 auto;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  overflow: hidden;
}

/* 头部蓝底（对齐源码 basic_info_box：#3978a3，padding 20px 30px 30px 50px，min-height 170px） */
.resume-header {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  min-height: 170px;
  padding: 20px 30px 30px 50px;
  background-color: @theme-blue;
  color: #fff;
}

/* 头部底部弧线遮罩：铺满下沿，白色曲线过渡到正文 */
.header-curve {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  width: 100%;
  height: 36px;
  display: block;
}

.header-main {
  flex: 1;
  min-width: 0;
}

.name {
  font-size: 26px;
  font-weight: 700;
  letter-spacing: 5px;
  margin-bottom: 12px;
}

/* 信息两列排列（对齐源码 dd float:left; min-width:50%，13px、行高 20px） */
.info-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  column-gap: 30px;
  row-gap: 10px;
  list-style: none;
  margin: 18px 0 0;
  padding: 0;
  font-size: 13px;
  line-height: 20px;
}

.info-item {
  display: flex;
  align-items: center;
  min-width: 0;
}

.info-icon {
  flex: 0 0 auto;
  width: 20px;
  height: 20px;
  margin-right: 8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;

  svg {
    width: 17px;
    height: 17px;
    fill: #fff;
  }

  .iconfont {
    font-size: 17px;
    color: #fff;
  }
}

.info-label {
  flex: 0 0 auto;
  width: 72px;
  white-space: nowrap;
  opacity: 0.85;
}

.info-value {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.avatar {
  flex: 0 0 auto;
  width: 96px;
  height: 96px;
  overflow: hidden;
  background: #f9f9f9;
  display: flex;
  align-items: center;
  justify-content: center;

  img,
  svg {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

/* 导出工具条（位于简历卡片外部上方） */
.resume-tools {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-bottom: 16px;
}

.tool-btn {
  cursor: pointer;
  border: 1px solid @theme-blue;
  background: #fff;
  color: @theme-blue;
  border-radius: 6px;
  padding: 7px 18px;
  font-size: 14px;
  transition: all 0.2s;

  &:hover {
    background: @theme-blue;
    color: #fff;
  }
}

/* 正文：左侧 #ddd 竖线（对齐源码 resume_content_all / ql-editor 13px、行高 22px、#555） */
.resume-body {
  position: relative;
  margin: 6px 30px 0 50px;
  padding: 0 20px 24px;
  font-size: 13px;
  line-height: 22px;
  color: #555;

  /* 竖线从第一个板块图标圆心处起向下，图标上方不露头 */
  &::before {
    content: "";
    position: absolute;
    left: 0;
    top: 37px;
    bottom: 0;
    width: 1px;
    background: #ddd;
  }
}

.section {
  position: relative;
  padding: 22px 0;

  & + .section {
    border-top: 1px solid #f0f2f5;
  }
}

/* 板块标题：圆形图标骑在左侧竖线上 + 加粗文字（对齐源码 module_tit） */
.section-title {
  display: flex;
  align-items: center;
  font-size: 18px;
  font-weight: 700;
  color: #333;
  margin: 0 0 16px -35px;

  .title-icon {
    position: relative;
    z-index: 2;
    width: 30px;
    height: 30px;
    border-radius: 50%;
    background: @theme-blue;
    color: #fff;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    margin-right: 15px;
    flex: 0 0 auto;

    svg {
      width: 18px;
      height: 18px;
      fill: #fff;
    }

    .iconfont {
      font-size: 18px;
      color: #fff;
    }
  }
}

/* 技术栈 */
.skill-list {
  list-style: none;
}

.skill-item {
  line-height: 22px;
  margin-bottom: 10px;

  &:last-child {
    margin-bottom: 0;
  }
}

.skill-label {
  font-weight: 700;
  color: #555;
  margin-right: 8px;
}

.skill-desc {
  color: #555;
}

/* 经历 / 项目条目 */
.exp-item,
.proj-item {
  margin-bottom: 16px;

  &:last-child {
    margin-bottom: 0;
  }
}

.exp-head {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 8px;
  font-size: 14px;
}

.exp-period {
  flex: 0 0 auto;
  color: @theme-blue;
}

.exp-company {
  flex: 1 1 auto;
  text-align: center;
  font-weight: 700;
  color: @theme-blue;
}

.exp-role {
  flex: 0 0 auto;
  margin-left: auto;
  text-align: right;
  color: @theme-blue;
}

.proj-title-row {
  margin-bottom: 4px;
}

.proj-title {
  font-weight: 700;
  font-size: 14px;
  color: @theme-blue;
}

.proj-subtitle {
  color: #555;
  margin-bottom: 8px;
}

.bullet-list {
  list-style: none;
  margin: 0;
  padding: 0;

  li {
    line-height: 22px;
    color: #555;
    padding-left: 16px;
    position: relative;

    &::before {
      content: "•";
      position: absolute;
      left: 4px;
      color: #999;
    }
  }
}

/* 项目经验条目用短横线前缀（对齐源码） */
.bullet-list.dash {
  li::before {
    content: "-";
    left: 2px;
    color: #555;
  }
}

.proj-link {
  display: inline-block;
  margin-top: 8px;
  color: @theme-blue;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
}

.eval-text {
  line-height: 22px;
  color: #555;
}

.edu-list {
  list-style: none;
}

.edu-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  line-height: 22px;
  font-size: 14px;
}

.edu-school {
  font-weight: 700;
  color: @theme-blue;
}

.edu-degree {
  color: @theme-blue;
}

@media (max-width: 768px) {
  .resume-header {
    padding: 20px 20px 32px;
  }

  .info-grid {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .avatar {
    width: 80px;
    height: 80px;
  }

  .resume-body {
    margin: 6px 16px 0 24px;
    padding: 8px 16px 20px;
  }

  .exp-head {
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
  }

  .edu-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
  }
}

/* 打印：只输出简历卡片，隐藏工具条与站点其他元素 */
@media print {
  /* 关键：强制浏览器把背景色/背景图/矢量图标一起输出，避免蓝底、圆底、竖线被剥成白底 */
  *,
  *::before,
  *::after {
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }

  .about-container {
    padding: 0;
    overflow: visible;
  }

  .resume-tools {
    display: none !important;
  }

  body * {
    visibility: hidden;
  }

  .resume-card,
  .resume-card * {
    visibility: visible;
  }

  .resume-card {
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    box-shadow: none;
    border-radius: 0;
  }

  /* 头部纯色兜底，防止个别打印引擎丢掉背景 */
  .resume-header {
    background-color: @theme-blue;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }

  /* 避免板块 / 条目被分页线截断 */
  .resume-header,
  .section,
  .exp-item,
  .proj-item {
    break-inside: avoid;
  }
}

/* ===== 敏感信息锁定态 ===== */
.locked-tip {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 14px;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.92);
}

.locked-tip .tool-btn {
  border-color: #fff;
  color: #fff;
}

.locked-tip .tool-btn:hover {
  background: #fff;
  color: @theme-blue;
}

.section-locked {
  padding: 14px 16px;
  background: #f6f8fa;
  border: 1px dashed #c9d6e2;
  border-radius: 8px;
  color: #7a8694;
  font-size: 13px;
  line-height: 22px;
}

.unlock-link {
  color: @theme-blue;
  cursor: pointer;
  text-decoration: underline;
}

.unlock-mask {
  position: fixed;
  inset: 0;
  z-index: 999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: rgba(0, 0, 0, 0.45);
}

.unlock-box {
  width: 100%;
  max-width: 380px;
  box-sizing: border-box;
  padding: 24px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
}

.unlock-title {
  margin: 0 0 8px;
  font-size: 18px;
  color: #333;
}

.unlock-desc {
  margin: 0 0 16px;
  font-size: 13px;
  line-height: 1.6;
  color: #888;
}

.unlock-input {
  width: 100%;
  box-sizing: border-box;
  padding: 10px 12px;
  font-size: 14px;
  border: 1px solid #d4dde6;
  border-radius: 8px;
  outline: none;
}

.unlock-input:focus {
  border-color: @theme-blue;
}

.unlock-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 16px;
}

.tool-btn.primary {
  background: @theme-blue;
  color: #fff;
}

.tool-btn.primary:hover {
  background: #2c6388;
  color: #fff;
}

.tool-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>
