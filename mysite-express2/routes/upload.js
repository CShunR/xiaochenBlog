var express = require("express");
var multer = require("multer");
const auth = require("../middleware/auth");
const { UploadError } = require("../utils/errors");
const { uploading, formatResponse } = require("../utils/tool");
const {
  addImageURLService,
  findAllImageService,
  delImageService
} = require("../service/uploadService");

// 本地文件上传路由（挂载在 /api/upload）
var localRouter = express.Router();

// 本地上传图片（需要登录）
localRouter.post("/", auth, function (req, res, next) {
  // single 方法里面书写上传控件的 name 值
  uploading.single("file")(req, res, function (err) {
    if (err instanceof multer.MulterError) {
      next(new UploadError("上传文件失败，请检查文件的大小，控制在 2MB 以内"));
    } else if (!req.file) {
      next(new UploadError("服务端无法找到上传的文件数据"));
    } else {
      const url = "/static/uploads/" + req.file.filename;
      res.send(formatResponse(0, "", url));
    }
  });
});

// 获取所有已上传的图片（公开）
localRouter.get("/", async function (req, res, next) {
  res.send(await findAllImageService());
});

// 删除一张图片（公开，对齐 Egg 路由）
localRouter.delete("/:id", async function (req, res, next) {
  res.send(await delImageService(req.params.id));
});

// 外链图片记录路由（挂载在 /api/uploadURL）
var urlRouter = express.Router();

// 保存外链图片 URL（公开）
urlRouter.post("/", async function (req, res, next) {
  res.send(await addImageURLService(req.body));
});

module.exports = { localRouter, urlRouter };
