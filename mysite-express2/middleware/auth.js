const jwt = require('jsonwebtoken');
const md5 = require('md5');
const { ForbiddenError } = require('../utils/errors');
const adminModel = require('../dao/model/adminModel');

/**
 * 登录鉴权中间件（对齐 Egg 的 auth 中间件）
 * 从请求头 Authorization: bearer <token> 解析并校验 token，
 * 校验通过后把当前登录管理员信息挂到 req.user，放行到下一个中间件/控制器。
 * 校验失败统一抛出 401 未登录错误。
 */
module.exports = async function auth(req, res, next) {
  try {
    const header = req.headers.authorization || '';
    // 兼容 "Bearer xxx" 和 "bearer xxx" 两种写法
    const token = header.split(' ')[1];
    if (!token) {
      throw new ForbiddenError('未登录，或者登录已经过期');
    }
    // 与登录签发时使用相同的秘钥：md5(JWT_SECRET)
    const payload = jwt.verify(token, md5(process.env.JWT_SECRET));
    const admin = await adminModel.findByPk(payload.id);
    if (!admin) {
      throw new ForbiddenError('未登录，或者登录已经过期');
    }
    // 只暴露安全字段，不返回密码
    req.user = {
      id: admin.dataValues.id,
      loginId: admin.dataValues.loginId,
      name: admin.dataValues.name,
    };
    next();
  } catch (e) {
    if (e instanceof ForbiddenError) {
      next(e);
    } else {
      // token 过期、被篡改或非法，统一按未登录处理
      next(new ForbiddenError('未登录，或者登录已经过期'));
    }
  }
};
