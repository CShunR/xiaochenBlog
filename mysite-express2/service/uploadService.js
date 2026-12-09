const fs = require("fs");
const path = require("path");
const {
  addUploadDao,
  findAllUploadDao,
  findOneUploadDao,
  deleteUploadDao
} = require("../dao/uploadDao");
const { formatResponse, handleDataPattern } = require("../utils/tool");

// 添加外链图片 URL 记录
module.exports.addImageURLService = async function (body) {
  const data = await addUploadDao({ url: body.url });
  return formatResponse(0, "", data);
};

// 查询所有外链图片
module.exports.findAllImageService = async function () {
  const data = await findAllUploadDao();
  return formatResponse(0, "", handleDataPattern(data));
};

// 删除图片：先删服务器文件，再删数据库记录
module.exports.delImageService = async function (id) {
  const image = await findOneUploadDao(id);
  if (image) {
    // url 形如 /static/uploads/xxx.jpg，取最后一段作为文件名
    const imageName = image.dataValues.url.split("/").pop();
    const filePath = path.join(__dirname, "../public/static/uploads", imageName);
    fs.unlink(filePath, () => {}); // 文件不存在时忽略报错
    await deleteUploadDao(id);
  }
  return formatResponse(0, "", true);
};
