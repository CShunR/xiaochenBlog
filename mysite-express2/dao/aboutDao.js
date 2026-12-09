// 关于我 / 简历

const aboutModel = require('./model/aboutModel');

// 查询单行简历记录，返回 dataValues；无记录返回 null
module.exports.findAboutDao = async function () {
    const data = await aboutModel.findOne();
    return data ? data.dataValues : null;
}

// 保存简历：存在则更新单行，不存在则新增；返回最新 dataValues
module.exports.saveAboutDao = async function (payload) {
    const row = await aboutModel.findOne();
    if (row) {
        await row.update(payload);
        const reloaded = await aboutModel.findOne();
        return reloaded ? reloaded.dataValues : null;
    }
    const created = await aboutModel.create(payload);
    return created.dataValues;
}
