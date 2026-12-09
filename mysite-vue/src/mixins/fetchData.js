// 公共的远程获取数据的代码
// 约定：具体组件中需要提供同名方法 fetchData，用来返回接口请求结果

export default function(defaultDataValue = []) {
    return {
        data() {
            return {
                isLoading: true,           
                data: defaultDataValue
            }
        },
        async created() {
            try {
                // 拦截器在业务失败时会返回 null，这里统一兜底成默认值，避免模板里 data.xxx 报 TypeError
                const result = await this.fetchData()
                this.data = result == null ? defaultDataValue : result
            } catch (err) {
                console.error('数据请求失败：', err)
                this.data = defaultDataValue
            } finally {
                // 无论成功失败都关闭 loading，避免页面卡死
                this.isLoading = false
            }
        }
    }
}