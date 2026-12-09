// 该文件负责对数据库进行初始化操作
const sequelize = require("./dbConnect"); // 数据库连接实例

const adminModel = require("./model/adminModel");
const bannerModel = require("./model/bannerModel");
const blogTypeModel = require("./model/blogTypeModel");
const blogModel = require("./model/blogModel");
const demoModel = require("./model/demoModel");
const messageModel = require("./model/messageModel");
const aboutModel = require("./model/aboutModel");
const settingModel = require("./model/settingModel");
const uploadModel = require("./model/uploadModel");

const md5 = require("md5");

(async function () {

    // 定义模型之间的关联关系

    // 博客和博客分类之间的关联
    blogTypeModel.hasMany(blogModel, { foreignKey: 'categoryId', targetKey: "id" });
    blogModel.belongsTo(blogTypeModel, { foreignKey: 'categoryId', targetKey: "id", as: "category" });

    // 博客和博客评论之间存在关联关系
    blogModel.hasMany(messageModel, { foreignKey: 'blogId', targetKey: 'id' });
    messageModel.belongsTo(blogModel, { foreignKey: 'blogId', targetKey: 'id', as: "blog" });

    // 将数据模型和表进行同步（生产库表结构已由备份导入，仅缺表时创建，不自动变更已有表结构）
    await sequelize.sync();

    // 同步完成之后，有一些表需要初始化数据：先查表是否有内容，没有内容才写入
    const adminCount = await adminModel.count();
    if (!adminCount) {
        await adminModel.create({
            loginId: "admin",
            name: "超级管理员",
            loginPwd: md5("123456")
        });
        console.log("初始化管理员数据完毕...");
    }

    // banner 初始化
    const bannerCount = await bannerModel.count();
    if (!bannerCount) {
        await bannerModel.bulkCreate([{
            "midImg": "/static/images/bg1_mid.jpg",
            "bigImg": "/static/images/bg1_big.jpg",
            "title": "塞尔达旷野之息",
            "description": "2017年年度游戏，期待续作"
        }, {
            "midImg": "/static/images/bg2_mid.jpg",
            "bigImg": "/static/images/bg2_big.jpg",
            "title": "塞尔达四英杰",
            "description": "四英杰里面你最喜欢的又是谁呢"
        }, {
            "midImg": "/static/images/bg3_mid.jpg",
            "bigImg": "/static/images/bg3_big.jpeg",
            "title": "日本街道",
            "description": "动漫中经常出现的日本农村街道，一份独特的恬静"
        }]);
        console.log("初始化首页标语数据...");
    }

    // 关于我 / 简历初始化（仅全新库写入默认示例；已有数据不覆盖）
    const aboutCount = await aboutModel.count();
    if (!aboutCount) {
        await aboutModel.create({
            name: "陈舜瑞",
            gender: "男",
            age: "28岁",
            years: "半年经验",
            phone: "135 6618 7046",
            email: "1073639976@qq.com",
            qq: "1073639976",
            wechat: "Echo",
            avatar: "",
            selfEvaluation: "专注前端开发领域，注重技术原理与项目实践结合，深入研读《Vue.js 设计与实现》等专业书籍，吃透 Vue 生态核心逻辑；新技术适配能力强，可快速完成技术调研、验证与业务落地。",
            skills: JSON.stringify([
                { label: "框架方面", desc: "精通 Vue2/3，理解框架核心原理以及差异，对周边生态（Vue Router、Pinia、ElementUI）有一定的使用心得和体会。" },
                { label: "工程化方面", desc: "熟练掌握 Webpack、Vite 等前端工程化工具，了解不同工具的核心原理以及差异，针对每种工具能实现自定义构建流程和打包优化。" },
                { label: "性能优化", desc: "掌握前端常见性能优化手段，包括代码分割、懒加载、资源优化等技术，降低 FCP 和 LCP 时间，提升用户交互体验。" }
            ]),
            experiences: JSON.stringify([
                { period: "2025.08 - 2026.11", company: "杭州景盛网络科技有限公司", role: "前端开发工程师", bullets: ["参与现有项目的代码重构，优化前端代码结构和性能。", "负责现有项目的日常维护，修复 bug 并进行功能优化。"] }
            ]),
            projects: JSON.stringify([
                { title: "独立开发个人博客", subtitle: "个人博客前台站点 ｜ 个人项目 ｜ Vue2 + vue-router + Vuex + Axios", bullets: ["基于 vue-cli4 搭建单页应用，固定侧边栏 + 主内容区 + 可变右侧栏三段式布局。", "axios 实例 + 响应拦截器统一拆壳与全局错误提示，11 个接口模块。"], link: "" }
            ]),
            education: JSON.stringify([
                { school: "杭州机电职业技术大学", degree: "计算机应用（大专）" }
            ])
        });
        console.log("初始化简历数据...");
    }

    // 全局设置初始化
    const settingCount = await settingModel.count();
    if (!settingCount) {
        await settingModel.create({
            avatar: '/static/images/avatar.jpeg',
            siteTitle: '我的个人空间',
            github: 'https://github.com/CShunR/xiaochenBlog',
            qq: '3263023350',
            qqQrCode: '/static/images/zuotian9652.jpg',
            weixin: 'yh777bao',
            weixinQrCode: '/static/images/zuotian9652.jpg',
            mail: 'duyi@gmail.com',
            icp: '黑ICP备17001719号',
            githubName: 'CShunR/xiaochenBlog',
            favicon: 'http://mdrs.yuanjin.tech/Fs4CDlC6mwe_WXLMIiXcmSJLHO4f'
        });
        console.log("初始化全局设置数据...");
    }

    console.log("数据库数据已经准备完毕....");
})();
