const BundleAnalyzerPlugin = require("webpack-bundle-analyzer").BundleAnalyzerPlugin;
if(process.env.NODE_ENV === "production"){
    //生产环境

    module.exports = {
        devtool: false,        // 生产不生成 source map（原来写 "none" 不是合法取值）
        // static 模式只在 dist 生成 report.html，不起本地服务，避免 --modern 双包重复占用 8888 端口
        plugins: [new BundleAnalyzerPlugin({ analyzerMode: "static", openAnalyzer: false })],
        //告诉它那些东西不用打包，一些公共库直接考CDN访问
        externals: {
            vue: "Vue",
            vuex: "Vuex",
            "vue-router": "VueRouter",
            axios: "axios"
        }
    };
}else{
    //开发环境   
    module.exports ={}
}