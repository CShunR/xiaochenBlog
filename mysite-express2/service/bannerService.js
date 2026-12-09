const { findBannerDao, updateBannerDao } = require("../dao/bannerDao");
const { handleDataPattern, formatResponse } = require("../utils/tool");
const { ValidationError } = require("../utils/errors");

module.exports.findBannerService = async function () {
    return formatResponse(0, "", handleDataPattern(await findBannerDao()));
}

module.exports.updateBannerService = async function (bannerArr) {
    // 全量覆盖前必须校验：非空数组才允许清空重写，避免空请求把整表标语清空
    if (!Array.isArray(bannerArr) || bannerArr.length === 0) {
        throw new ValidationError("首页标语数据不能为空");
    }
    const data = await updateBannerDao(bannerArr);
    return formatResponse(0, "", handleDataPattern(data));
}
