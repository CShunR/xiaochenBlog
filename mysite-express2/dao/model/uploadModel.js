const { DataTypes } = require("sequelize");
const sequelize = require("../dbConnect");

// 外链图片记录表（对齐 Egg 的 Upload 模型，只存图片 URL）
module.exports = sequelize.define("upload", {
  url: {
    type: DataTypes.STRING,
    allowNull: false
  }
}, {
  freezeTableName: true,
  createdAt: false,
  updatedAt: false
});
