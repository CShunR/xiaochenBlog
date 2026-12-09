const { DataTypes } = require('sequelize');
const sequelize = require('../dbConnect');

// 简历 / 关于我（单行记录）
// 标量字段直接存列；skills / experiences / projects / education 为结构化数组，以 JSON 字符串存入 TEXT 列
module.exports = sequelize.define('about', {
    // 旧版简历外链地址（保留兼容，新结构不再依赖）
    url: {
        type: DataTypes.STRING,
        allowNull: true
    },
    // 基础信息
    name: { type: DataTypes.STRING, allowNull: true },
    gender: { type: DataTypes.STRING, allowNull: true },
    age: { type: DataTypes.STRING, allowNull: true },
    years: { type: DataTypes.STRING, allowNull: true },
    phone: { type: DataTypes.STRING, allowNull: true },
    email: { type: DataTypes.STRING, allowNull: true },
    qq: { type: DataTypes.STRING, allowNull: true },
    wechat: { type: DataTypes.STRING, allowNull: true },
    avatar: { type: DataTypes.STRING, allowNull: true },
    // 自我评价（长文本）
    selfEvaluation: { type: DataTypes.TEXT, allowNull: true },
    // 结构化板块（JSON 字符串）
    skills: { type: DataTypes.TEXT, allowNull: true },
    experiences: { type: DataTypes.TEXT, allowNull: true },
    projects: { type: DataTypes.TEXT, allowNull: true },
    education: { type: DataTypes.TEXT, allowNull: true },
}, {
    freezeTableName: true,
    createdAt: false,
    updatedAt: false
});
