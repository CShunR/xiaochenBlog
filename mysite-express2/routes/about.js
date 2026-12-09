var express = require('express');
const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const md5 = require('md5');
const auth = require('../middleware/auth');
var router = express.Router();
const { findAboutService, updateAboutService } = require('../service/aboutService');
const { formatResponse } = require('../utils/tool');
const {
  createToken,
  verifyToken,
  isRateLimited,
  recordFail,
  resetFail,
  TTL_SECONDS,
} = require('../utils/aboutGuard');

// 可选管理员鉴权：携带有效后台 JWT 时视为已解锁，
// 保证管理后台/预览读取完整简历（保存接口仍强制走 auth）。
function isAdminRequest(req) {
  try {
    const header = req.headers.authorization || '';
    const token = header.split(' ')[1];
    if (!token) return false;
    jwt.verify(token, md5(process.env.JWT_SECRET));
    return true;
  } catch (e) {
    return false;
  }
}

// 取真实客户端 IP（Nginx 反代后优先读 X-Forwarded-For 首段）
function clientIp(req) {
  const xff = (req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  return xff || req.ip || (req.connection && req.connection.remoteAddress) || 'unknown';
}

// 查询简历（公开）：默认脱敏；携带有效查看 token 或管理员 token 返回明文
router.get('/', async function (req, res, next) {
  const viewToken = req.headers['x-about-token'] || req.query.aboutToken;
  const unlocked = verifyToken(viewToken) || isAdminRequest(req);
  res.send(await findAboutService({ unlocked }));
});

// 密码解锁：校验通过后签发短期 token
router.post('/unlock', async function (req, res) {
  const ip = clientIp(req);

  if (isRateLimited(ip)) {
    return res.send(formatResponse(429, '尝试次数过多，请 10 分钟后再试', null));
  }

  const password = String((req.body && req.body.password) || '');
  const expected = process.env.ABOUT_VIEW_PASSWORD;

  if (!expected) {
    return res.send(formatResponse(500, '服务器未配置查看密码', null));
  }

  // 等长后再做恒定时间比较，避免 timingSafeEqual 长度不一致抛异常
  const ok =
    password.length === expected.length &&
    crypto.timingSafeEqual(Buffer.from(password), Buffer.from(expected));

  if (!ok) {
    recordFail(ip);
    return res.send(formatResponse(401, '密码错误', null));
  }

  resetFail(ip);
  return res.send(
    formatResponse(0, 'ok', { token: createToken(), expiresIn: TTL_SECONDS })
  );
});

// 保存简历（需要登录，整包覆盖）
router.post('/', auth, async function (req, res, next) {
  res.send(await updateAboutService(req.body));
});

module.exports = router;
