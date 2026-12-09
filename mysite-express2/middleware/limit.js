const { ValidationError } = require('../utils/errors');

// 限流配置（对齐 Egg 的 messageLimit 配置）
const DURATION = 60; // 统计窗口：60 秒
const TIMES = 3; // 窗口内最多允许请求 3 次
const LIMIT = 300; // 达到上限后的锁定时长：300 秒
const MESSAGE = '您的操作过于频繁，请稍后再试';

/**
 * 评论 / 留言限流中间件（基于 session 计数）
 * 60 秒内最多 3 次；达到 3 次后重新计时并锁定 300 秒，超限抛出 406 错误。
 */
module.exports = function limit(req, res, next) {
  const session = req.session;
  const now = Date.now();

  if (!Number.isInteger(session.times)) session.times = 0;
  if (!Number.isInteger(session.from)) session.from = now;
  if (!Number.isInteger(session.timeout)) session.timeout = DURATION * 1000;

  let curTimes = ++session.times; // 包含本次在内的当前次数
  const from = session.from; // 上一次计时起点
  const dis = now - from; // 距计时起点的间隔
  const timeout = session.timeout; // 当前窗口时长

  if (dis > timeout) {
    // 约定时间已过，重新计数
    curTimes = session.times = 1;
    session.from = now;
    session.timeout = DURATION * 1000;
  } else if (curTimes > TIMES) {
    // 次数已超过极限值
    return next(new ValidationError(MESSAGE));
  }

  if (curTimes === TIMES) {
    // 次数刚达到极限值，重新计时并延长锁定时间
    session.from = now;
    session.timeout = LIMIT * 1000;
  }

  next();
};
