const { validate } = require("validate.js");
const { ValidationError, UnknownError } = require("../utils/errors");
const fs = require("fs");
const {
  addMessageDao,
  findMessageByPageDao,
  deleteMessageDao,
  findOneMessageDao
} = require("../dao/messageDao");
const { findBlogByIdDao } = require("../dao/blogDao");
const { formatResponse, handleDataPattern } = require("../utils/tool");
const dir = "./public/static/avatar";

/**
 * 读取头像目录下的所有文件名
 * @param {*} dir 目录地址
 */
function readDirLength(dir) {
  return new Promise((resolve) => {
    fs.readdir(dir, (err, files) => {
      if (err) throw new UnknownError();
      resolve(files);
    });
  });
}

// 新增评论或者留言
module.exports.addMessageService = async function (newMessage) {
  // 数据验证规则
  const messageRule = {
    nickname: {
      presence: { allowEmpty: false },
      type: "string"
    },
    content: {
      presence: { allowEmpty: false },
      type: "string"
    },
    blogId: {
      type: "string"
    }
  };

  // 进行数据验证
  const validateResult = validate.validate(newMessage, messageRule);
  if (!validateResult) {
    newMessage.blogId = newMessage.blogId ? newMessage.blogId : null;
    newMessage.createDate = Date.now();
    // 随机挑选一个默认头像
    const files = await readDirLength(dir);
    const randomIndex = Math.floor(Math.random() * files.length);
    newMessage.avatar = "/static/avatar/" + files[randomIndex];
    // 接下来开始新增
    const data = await addMessageDao(newMessage);
    // 如果是文章的评论，对应文章的评论数量自增
    if (newMessage.blogId) {
      const blogData = await findBlogByIdDao(newMessage.blogId);
      if (blogData) {
        blogData.commentNumber++;
        await blogData.save();
      }
    }
    return formatResponse(0, "", data);
  } else {
    throw new ValidationError("数据验证失败");
  }
};

// 分页获取评论或者留言（type: comment 评论 / message 留言）
module.exports.findMessageByPageService = async function (pageInfo, type) {
  const data = await findMessageByPageDao(pageInfo, type);
  const rows = handleDataPattern(data.rows);
  return formatResponse(0, "", {
    total: data.count,
    rows: rows
  });
};

// 删除留言或者评论
module.exports.deleteMessageService = async function (id) {
  const msg = await findOneMessageDao(id);
  if (msg) {
    // 如果删除的是文章评论，对应文章评论数自减
    if (msg.dataValues.blogId) {
      const blogData = await findBlogByIdDao(msg.dataValues.blogId);
      if (blogData) {
        blogData.commentNumber--;
        await blogData.save();
      }
    }
    await deleteMessageDao(id);
  }
  return formatResponse(0, "", true);
};
