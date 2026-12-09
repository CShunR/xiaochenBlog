import axios from "axios"
import showMessage from "../utils/showMessage";

const ins = axios.create();    //创建一个axios实例

// 成功响应：统一拆壳，业务层拿到的直接是 data
ins.interceptors.response.use(function(resp){
    if(!resp.data || resp.data.code !== 0 ){
        showMessage({
            content: (resp.data && resp.data.msg) || "请求失败",
            type : "error"
        })
        // 约定：失败时返回 null，调用方需自行判空（mixins/fetchData.js 已统一兜底）
        return null
    }

    return resp.data.data;
}, function(error){
    // 网络层错误（超时、断网、5xx）也要给用户提示，否则页面会静默卡住
    showMessage({
        content: "网络异常，请稍后重试",
        type : "error"
    })
    return Promise.reject(error)
})

export default ins;