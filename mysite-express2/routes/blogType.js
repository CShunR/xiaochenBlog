var express = require("express");
const auth = require("../middleware/auth");
const {
  addBlogTypeService,
  findAllBlogTypeService,
  findOneBlogTypeService,
  updateBlogTypeService,
  deleteBlogTypeService
} = require("../service/blogTypeService");
var router = express.Router();

// 添加博客分类（需要登录）
router.post("/", auth, async function(req, res, next){
    res.send(await addBlogTypeService(req.body));
})

// 获取博客分类（公开）
router.get("/", async function(req, res, next){
    res.send(await findAllBlogTypeService());
})

// 获取其中一个博客分类（公开）
router.get("/:id", async function(req, res, next){
    res.send(await findOneBlogTypeService(req.params.id));
})

// 修改其中一个博客分类（需要登录）
router.put("/:id", auth, async function(req, res, next){
    res.send(await updateBlogTypeService(req.params.id, req.body));
})

// 删除其中一个博客分类（需要登录）
router.delete("/:id", auth, async function(req, res, next){
    res.send(await deleteBlogTypeService(req.params.id));
})

module.exports = router;
