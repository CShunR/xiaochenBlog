import { getAbout, unlockAbout } from "@/api/about";

// 查看密码 token 仅存 sessionStorage：同标签页刷新保留，关闭标签页即失效
const TOKEN_KEY = "about_view_token";

function readToken() {
  try {
    return sessionStorage.getItem(TOKEN_KEY) || "";
  } catch (e) {
    return "";
  }
}

function writeToken(token) {
  try {
    if (token) sessionStorage.setItem(TOKEN_KEY, token);
    else sessionStorage.removeItem(TOKEN_KEY);
  } catch (e) {
    /* 隐私模式等场景下 sessionStorage 不可用，静默降级为内存态 */
  }
}

export default {
  namespaced: true,
  state: {
    loading: false,
    data: {},
    token: readToken(),
  },
  mutations: {
    setLoading(state, payload) {
      state.loading = payload;
    },
    setData(state, payload) {
      state.data = payload || {};
    },
    setToken(state, token) {
      state.token = token || "";
      writeToken(state.token);
    },
  },
  actions: {
    // force=true 时跳过「已有数据不重复请求」缓存（解锁/锁定后需要重新拉取）
    async fetchAbout(ctx, options = {}) {
      const force = !!options.force;
      if (!force && Object.keys(ctx.state.data).length) return;

      ctx.commit("setLoading", true);
      try {
        const resp = await getAbout(ctx.state.token);
        ctx.commit("setLoading", false);
        if (!resp) return; // 请求失败拦截器已提示，保留旧数据

        // 后端仍判定为锁定，说明本地 token 已过期/失效，清掉避免反复携带
        if (resp.locked && ctx.state.token) {
          ctx.commit("setToken", "");
        }
        ctx.commit("setData", resp);
      } catch (err) {
        ctx.commit("setLoading", false);
      }
    },

    // 校验密码并拉取明文；成功返回 true，失败返回 false（错误提示由拦截器弹出）
    async unlock(ctx, password) {
      const resp = await unlockAbout(password);
      if (!resp || !resp.token) return false;
      ctx.commit("setToken", resp.token);
      await ctx.dispatch("fetchAbout", { force: true });
      return true;
    },

    // 手动锁定：清除 token 并重新拉取脱敏数据
    async lock(ctx) {
      ctx.commit("setToken", "");
      await ctx.dispatch("fetchAbout", { force: true });
    },
  },
};
