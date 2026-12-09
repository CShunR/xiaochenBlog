import {getBanners} from "@/api/banner";

export default {
    namespaced: true,
    state: {
        loading: false,
        data: [],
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
        async fetchData(ctx){
            //因为数据存在vuex中，请求数据的时候可以先判断vuex中有没有数据
            if(ctx.state.data.length){ return }
            ctx.commit("setLoading", true)
            const resp = await getBanners();
            if(resp){ ctx.commit("setData", resp) }   // 请求失败时保持空数组，不把 null 写进 state
            ctx.commit("setLoading", false)
        }
    }
}