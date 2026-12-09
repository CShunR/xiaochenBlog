<template>
  <img
    class="avatar-container"
    :src="current"
    :style="{
      width: size + 'px',
      height: size + 'px',
    }"
    @error="handleError"
  />
</template>

<script>
// 默认头像：数据库头像缺失 / 加载失败时回退，避免裂图破图标
const FALLBACK = "/static/images/avatar.jpeg";

export default {
  props: {
    url: {
      type: String,
      required: true,
    },
    size: {
      type: Number,
      default: 150,
    },
  },
  data() {
    return {
      fallback: FALLBACK,
      current: this.url || FALLBACK,
    };
  },
  watch: {
    url(val) {
      this.current = val || this.fallback;
    },
  },
  methods: {
    handleError() {
      // 只回退一次，避免默认图也加载失败时反复触发
      if (this.current !== this.fallback) {
        this.current = this.fallback;
      }
    },
  },
};
</script>

<style scoped>
/* 带有作用域的样式 */
.avatar-container {
  border-radius: 50%;
  object-fit: cover;
  display: block;
}
</style>
