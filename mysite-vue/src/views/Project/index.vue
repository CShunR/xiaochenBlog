<template>
  <div class="project-container" ref="projectContainer" v-loading="loading">
    <div v-for="item in data" :key="item.id" class="project-item">
      <a
        :href="item.url || 'javascript:;'"
        :target="item.url ? '_blank' : '_self'"
        @click="handleLink(item, $event)"
      >
        <img class="thumb" v-lazy="item.thumb" />
      </a>
      <div class="info">
        <h2>
          <a
            :href="item.url || 'javascript:;'"
            :target="item.url ? '_blank' : '_self'"
            @click="handleLink(item, $event)"
          >
            {{ item.name }}
          </a>
        </h2>
        <a
          class="github"
          target="_blank"
          :href="item.github"
          v-if="item.github"
        >
          github
        </a>
        <p v-for="(desc, i) in item.description" :key="i">
          {{ desc }}
        </p>
      </div>
    </div>

    <Empty v-if="data.length === 0 && !loading"/>
  </div>
</template>

<script>
  import mainScroll from "@/mixins/mainScroll.js";
  import Empty from "@/components/Empty";
  import { mapState } from "vuex";
  export default {
    mixins: [mainScroll("projectContainer")],
    computed: mapState("project", ["loading", "data"]),
    components: {
      Empty
    },
    created() {
      this.$store.dispatch("project/fetchProject");
    },
    methods: {
      // 没有外链时阻止跳转，改用统一提示（不写 javascript:alert 这种内联伪协议）
      handleLink(item, e){
        if(!item.url){
          e.preventDefault();
          this.$showMessage({ content: "该项目无法通过外网访问", type: "info" });
        }
      }
    },
  };
</script>

<style lang="less" scoped>
@import "~@/styles/var.less";
.project-container {
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  padding: 20px;
  position: relative;
  overflow-y: auto;
  scroll-behavior: smooth;
}
.project-item {
  transition: 0.5s;
  padding: 20px;
  display: flex;
  margin-bottom: 20px;
  &:hover {
    box-shadow: -1px 1px 5px #000;
    transform: scale(1.01) translate(3px, -3px);
    color: inherit;
  }
  .thumb {
    width: 250px;
    min-height: 150px;
    flex: 0 0 auto;
    object-fit: cover;
    border-radius: 5px;
    margin-right: 15px;
  }
  .info {
    line-height: 1.7;
    flex: 1 1 auto;
    h2 {
      margin: 0;
    }
  }
  .github {
    font-size: 14px;
    color: @primary;
  }
}
</style>