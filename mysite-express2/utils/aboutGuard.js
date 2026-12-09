// =====================================================================
// 关于我「敏感信息查看密码」相关工具
// 1) 无状态签名 token：密码校验通过后签发，前端携带后才返回明文
// 2) 按 IP 的失败次数限流，防止密码被暴力尝试
// 说明：token 用 HMAC-SHA256 签名，服务端不存会话；重启后旧 token 仍有效
//      （密钥不变时），过期时间由 ABOUT_VIEW_TTL_SECONDS 控制。
// =====================================================================
const crypto = require('crypto');

// 解锁有效期（秒），默认 2 小时；前端 sessionStorage 关闭标签页即清除
const TTL_SECONDS = Number(process.env.ABOUT_VIEW_TTL_SECONDS) || 7200;

// 同一 IP 在失败窗口内最多尝试次数
const MAX_FAIL = 8;
const FAIL_WINDOW_MS = 10 * 60 * 1000;

// HMAC 密钥：优先独立密钥，未配置时回退为查看密码本身
function getSecret() {
  return (
    process.env.ABOUT_VIEW_SECRET ||
    process.env.ABOUT_VIEW_PASSWORD ||
    'about-view-dev-secret'
  );
}

function b64url(obj) {
  return Buffer.from(JSON.stringify(obj)).toString('base64url');
}

function sign(body) {
  return crypto.createHmac('sha256', getSecret()).update(body).digest('base64url');
}

// 签发 token：base64url(payload).signature
function createToken() {
  const body = b64url({ exp: Date.now() + TTL_SECONDS * 1000 });
  return `${body}.${sign(body)}`;
}

// 校验 token：签名必须一致且未过期（使用恒定时间比较，防时序攻击）
function verifyToken(token) {
  if (!token || typeof token !== 'string') return false;
  const dot = token.indexOf('.');
  if (dot <= 0) return false;

  const body = token.slice(0, dot);
  const sig = token.slice(dot + 1);
  const expected = sign(body);

  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false;

  try {
    const payload = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
    return typeof payload.exp === 'number' && payload.exp > Date.now();
  } catch (e) {
    return false;
  }
}

// ===== 失败限流（内存态，pm2 单实例足够；多实例需换 Redis）=====
const failMap = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  const arr = (failMap.get(ip) || []).filter((t) => now - t < FAIL_WINDOW_MS);
  failMap.set(ip, arr);
  return arr.length >= MAX_FAIL;
}

function recordFail(ip) {
  const now = Date.now();
  const arr = (failMap.get(ip) || []).filter((t) => now - t < FAIL_WINDOW_MS);
  arr.push(now);
  failMap.set(ip, arr);
}

function resetFail(ip) {
  failMap.delete(ip);
}

// 周期性清理过期 IP，避免 Map 无限增长
const cleaner = setInterval(() => {
  const now = Date.now();
  for (const [ip, arr] of failMap) {
    const valid = arr.filter((t) => now - t < FAIL_WINDOW_MS);
    if (valid.length) failMap.set(ip, valid);
    else failMap.delete(ip);
  }
}, FAIL_WINDOW_MS);
if (typeof cleaner.unref === 'function') cleaner.unref();

module.exports = {
  TTL_SECONDS,
  createToken,
  verifyToken,
  isRateLimited,
  recordFail,
  resetFail,
};
