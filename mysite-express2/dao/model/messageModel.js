const { DataTypes } = require("sequelize");
const sequelize = require("../dbConnect");

// 定义数据模型
module.exports = sequelize.define("message", {
    nickname: {
        type: DataTypes.STRING,
        allowNull: false
    },
    content: {
        type: DataTypes.STRING,
        allowNull: false
    },
    createDate: {
        type: DataTypes.STRING,
        allowNull: false
    },
    avatar: {
        type: DataTypes.STRING,
        allowNull: false
    },
    // 所属文章 id（外键，关联 blog 表）；为空表示留言，非空表示评论
    blogId: {
        type: DataTypes.INTEGER,
        allowNull: true
    }
},{
    freezeTableName: true,
    createdAt: false,
    updatedAt: false
});
