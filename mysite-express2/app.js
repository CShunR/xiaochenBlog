// 引包
var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
const session = require("express-session");
const { ForbiddenError, ServiceError, UnknownError } = require("./utils/errors");
const { formatResponse } = require("./utils/tool");

// 默认读取项目根目录下的 .env 环境变量文件
require("dotenv").config();
require("express-async-errors");
// 引入数据库连接与初始化
require("./dao/db");

// 引入路由
var adminRouter = require('./routes/admin');
var bannerRouter = require('./routes/banner');
var { localRouter: uploadRouter, urlRouter: uploadURLRouter } = require('./routes/upload');
var blogTypeRouter = require('./routes/blogType');
var blogRouter = require('./routes/blog');
var demoRouter = require('./routes/demo');
var messageRouter = require('./routes/message');
var aboutRouter = require('./routes/about');
var settingRouter = require('./routes/setting');
var captchaRouter = require("./routes/captcha");

// 创建服务器实例
var app = express();

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: true,
  saveUninitialized: true
}));

// 基础中间件
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// 路由挂载（鉴权由各路由内部的 auth 中间件按接口逐一控制）
app.use('/api/admin', adminRouter);
app.use('/api/banner', bannerRouter);
app.use('/api/upload', uploadRouter);
app.use('/api/uploadURL', uploadURLRouter);
app.use('/api/blogtype', blogTypeRouter);
app.use('/api/blog', blogRouter);
app.use('/api/project', demoRouter);
app.use('/api/message', messageRouter);
app.use('/api/comment', messageRouter);
app.use('/api/about', aboutRouter);
app.use('/api/setting', settingRouter);
app.use('/res/captcha', captchaRouter);

// 404
app.use(function (req, res, next) {
  next(createError(404));
});

// 统一错误处理：业务错误按自定义结构返回，其余按服务器内部错误处理
app.use(function (err, req, res, next) {
  if (err.status === 404) {
    res.status(200).send(formatResponse(404, '服务器没有对应的资源', null));
  } else if (err.name === 'UnauthorizedError') {
    res.send(new ForbiddenError('未登录，或者登录已经过期').toResponseJSON());
  } else if (err instanceof ServiceError) {
    res.send(err.toResponseJSON());
  } else {
    console.error(err);
    res.send(new UnknownError().toResponseJSON());
  }
});

module.exports = app;
