/**
 * MongoDB(mysite) -> MySQL(mysite2) 数据迁移脚本
 * 运行：node scripts/migrate-mongo-to-mysql.js
 *
 * 映射规则：
 *  - Mongo _id(ObjectId) 不照搬，MySQL 用自增主键；关联字段通过映射表转换
 *  - blog.categoryId  -> 新 blogType.id
 *  - message.blogId   -> 新 blog.id（留言保持 null）
 *  - blog.toc / project.description 为数组，入库前 JSON.stringify
 *  - createDate 时间戳转字符串
 *  - admins.loginPwd 已是 md5 哈希，直接照搬，不再加密
 */
require("dotenv").config();
const mysql2 = require("mysql2/promise");
const { MongoClient } = require("mongodb");
const sequelize = require("../dao/dbConnect");

const adminModel = require("../dao/model/adminModel");
const aboutModel = require("../dao/model/aboutModel");
const bannerModel = require("../dao/model/bannerModel");
const blogTypeModel = require("../dao/model/blogTypeModel");
const blogModel = require("../dao/model/blogModel");
const messageModel = require("../dao/model/messageModel");
const demoModel = require("../dao/model/demoModel");
const settingModel = require("../dao/model/settingModel");
const uploadModel = require("../dao/model/uploadModel");

// 与 dao/db.js 保持一致的模型关联
blogTypeModel.hasMany(blogModel, { foreignKey: "categoryId", targetKey: "id" });
blogModel.belongsTo(blogTypeModel, { foreignKey: "categoryId", targetKey: "id", as: "category" });
blogModel.hasMany(messageModel, { foreignKey: "blogId", targetKey: "id" });
messageModel.belongsTo(blogModel, { foreignKey: "blogId", targetKey: "id", as: "blog" });

const MONGO_URL = process.env.MONGO_URL || "mongodb://127.0.0.1:27017";
const MONGO_DB = "mysite";

// 按依赖逆序清空，保证可重复执行
async function clearTables() {
  await messageModel.destroy({ where: {} });
  await blogModel.destroy({ where: {} });
  await demoModel.destroy({ where: {} });
  await uploadModel.destroy({ where: {} });
  await bannerModel.destroy({ where: {} });
  await settingModel.destroy({ where: {} });
  await aboutModel.destroy({ where: {} });
  await blogTypeModel.destroy({ where: {} });
  await adminModel.destroy({ where: {} });
}

async function main() {
  // 1. 先不指定数据库连接，确保 MySQL 中存在目标库
  const raw = await mysql2.createConnection({
    host: process.env.DB_HOST || "localhost",
    port: 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
  });
  await raw.query(
    `CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME}\` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci`
  );
  await raw.end();

  // 2. 连接 Sequelize 并同步表结构
  await sequelize.authenticate();
  await sequelize.sync();
  await clearTables();

  // 3. 连接 MongoDB
  const client = new MongoClient(MONGO_URL);
  await client.connect();
  const mdb = client.db(MONGO_DB);

  const count = {};

  // 4. 博客分类（先迁，供文章关联）
  const btMap = {};
  const blogTypes = await mdb.collection("blogType").find().toArray();
  for (const doc of blogTypes) {
    const row = await blogTypeModel.create({
      name: doc.name,
      order: doc.order || 0,
      articleCount: doc.articleCount || 0,
    });
    btMap[doc._id.toString()] = row.id;
  }
  count.blogType = blogTypes.length;

  // 5. 管理员（密码哈希照搬）
  const admins = await mdb.collection("admins").find().toArray();
  for (const doc of admins) {
    await adminModel.create({
      loginId: doc.loginId,
      name: doc.name,
      loginPwd: doc.loginPwd,
    });
  }
  count.admin = admins.length;

  // 6. 关于我
  const abouts = await mdb.collection("abouts").find().toArray();
  for (const doc of abouts) {
    await aboutModel.create({ url: doc.url || "" });
  }
  count.about = abouts.length;

  // 7. 全局设置（取用户改过的 setting 集合，忽略旧默认 settings）
  const settingDoc = await mdb.collection("setting").findOne();
  if (settingDoc) {
    await settingModel.create({
      avatar: settingDoc.avatar || "",
      siteTitle: settingDoc.siteTitle || "",
      github: settingDoc.github || "",
      qq: settingDoc.qq || "",
      qqQrCode: settingDoc.qqQrCode || "",
      weixin: settingDoc.weixin || "",
      weixinQrCode: settingDoc.weixinQrCode || "",
      mail: settingDoc.mail || "",
      icp: settingDoc.icp || "",
      githubName: settingDoc.githubName || "",
      favicon: settingDoc.favicon || "",
    });
    count.setting = 1;
  }

  // 8. 首页标语
  const banners = await mdb.collection("banner").find().toArray();
  for (const doc of banners) {
    await bannerModel.create({
      midImg: doc.midImg || "",
      bigImg: doc.bigImg || "",
      title: doc.title || "",
      description: doc.description || "",
    });
  }
  count.banner = banners.length;

  // 9. 外链图片记录
  const uploads = await mdb.collection("upload").find().toArray();
  for (const doc of uploads) {
    await uploadModel.create({ url: doc.url || "" });
  }
  count.upload = uploads.length;

  // 10. 项目（project -> demo）
  const projects = await mdb.collection("project").find().toArray();
  for (const doc of projects) {
    await demoModel.create({
      name: doc.name || "",
      url: doc.url || "",
      github: doc.github || "",
      description: JSON.stringify(Array.isArray(doc.description) ? doc.description : []),
      thumb: doc.thumb || "",
      order: doc.order || 0,
    });
  }
  count.project = projects.length;

  // 11. 博客文章（供评论关联）
  const blogMap = {};
  const blogs = await mdb.collection("blog").find().toArray();
  for (const doc of blogs) {
    const row = await blogModel.create({
      categoryId: doc.categoryId ? btMap[doc.categoryId.toString()] || null : null,
      title: doc.title || "",
      description: doc.description || "",
      toc: JSON.stringify(Array.isArray(doc.toc) ? doc.toc : []),
      htmlContent: doc.htmlContent || "",
      thumb: doc.thumb || "",
      scanNumber: doc.scanNumber || 0,
      commentNumber: doc.commentNumber || 0,
      createDate: String(doc.createDate || Date.now()),
    });
    blogMap[doc._id.toString()] = row.id;
  }
  count.blog = blogs.length;

  // 12. 留言 / 评论
  const messages = await mdb.collection("messages").find().toArray();
  for (const doc of messages) {
    await messageModel.create({
      nickname: doc.nickname || "",
      content: doc.content || "",
      createDate: String(doc.createDate || Date.now()),
      avatar: doc.avatar || "",
      blogId: doc.blogId ? blogMap[doc.blogId.toString()] || null : null,
    });
  }
  count.message = messages.length;

  console.log("迁移完成，各表条数：", count);

  await client.close();
  await sequelize.close();
}

main().catch((e) => {
  console.error("迁移失败：", e);
  process.exit(1);
});
