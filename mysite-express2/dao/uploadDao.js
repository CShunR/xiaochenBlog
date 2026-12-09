const uploadModel = require("./model/uploadModel");

// 新增一条外链图片记录
module.exports.addUploadDao = async function (data) {
  const { dataValues } = await uploadModel.create(data);
  return dataValues;
};

// 查询所有外链图片
module.exports.findAllUploadDao = async function () {
  return await uploadModel.findAll();
};

// 根据 id 查询一条图片记录
module.exports.findOneUploadDao = async function (id) {
  return await uploadModel.findByPk(id);
};

// 删除一条外链图片记录
module.exports.deleteUploadDao = async function (id) {
  return await uploadModel.destroy({ where: { id } });
};
