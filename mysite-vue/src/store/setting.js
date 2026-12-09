import {getSetting} from "@/api/setting.js";
import {titleController} from "@/utils";

export default {
    namespaced: true,
    state: {
        loading: false,
        data: null
    },
    mutations: {
        setLoading(state, payload){
            state.loading = payload;
        },
        setData(state, payload){
            state.data = payload;
        }
    },
    actions: {
        async fetchSetting(ctx){
            ctx.commit("setLoading", true);
            const resp = await getSetting();
            ctx.commit("setLoading", false);
            if(!resp){ return }          // 请求失败时拦截器已提示，这里直接结束，避免 resp.xxx 报错
            ctx.commit("setData", resp);
            if(resp.favicon){
                document.querySelectorAll('link[rel*="icon"]').forEach(link => link.remove());
                const link = document.createElement('link');
                link.rel = "shortcut icon";
                link.type = "image/x-icon";
                link.href = resp.favicon
                document.querySelector("head").appendChild(link);
            }
            if(resp.siteTitle){
                titleController.setSiteTitle(resp.siteTitle);
            }
        }
    }
}