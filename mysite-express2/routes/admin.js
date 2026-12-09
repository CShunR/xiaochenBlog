var express = require('express');
var router = express.Router();
const auth = require('../middleware/auth');
const { formatResponse } = require("../utils/tool");
const { loginService, updateAdminService } = require("../service/adminService");
const { ValidationError } = require('../utils/errors');

// 登录（公开）
router.post('/login', async function(req, res, next) {
  // 验证码校验
  if (!req.session.captcha || !req.body.captcha ||
    req.body.captcha.toLowerCase() !== req.session.captcha.toLowerCase()) {
    throw new ValidationError("验证码错误");
  }
  // 校验通过后立即清空验证码，防止同一验证码被重复使用
  req.session.captcha = null;

  // 校验账号密码并签发 token
  const result = await loginService(req.body);
  if (result.token) {
    res.setHeader("authentication", result.token);
  }
  res.send(formatResponse(0, "", result.data));
});

// 恢复登录状态（需要登录）
router.get("/whoami", auth, function(req, res, next) {
  // req.user 由 auth 中间件挂载
  res.send(formatResponse(0, "", req.user));
});

// 修改管理员信息（需要登录）
router.put("/", auth, async function(req, res, next) {
  res.send(await updateAdminService(req.body, req.user));
});

module.exports = router;
