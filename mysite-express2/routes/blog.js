var express = require("express");
const auth = require("../middleware/auth");
const {
  addBlogService,
  findBlogByPageService,
  findBlogByIdService,
  updateBlogService,
  deleteBlogService
} = require("../service/blogService");
var router = express.Router();

// 添加博客（需要登录）
router.post("/", auth, async function(req, res, next){
    res.send(await addBlogService(req.body));
})

// 分页获取博客（公开）
router.get("/", async function(req, res, next){
    res.send(await findBlogByPageService(req.query));
})

// 获取其中一个博客（公开）
router.get("/:id", async function(req, res, next){
    const reqHeaders = req.headers;
    res.send(await findBlogByIdService(req.params.id, reqHeaders.authorization));
})

// 修改其中一个博客（需要登录）
router.put("/:id", auth, async function(req, res, next){
    res.send(await updateBlogService(req.params.id, req.body));
})

// 删除其中一个博客（需要登录）
router.delete("/:id", auth, async function(req, res, next){
    res.send(await deleteBlogService(req.params.id));
})

module.exports = router;
