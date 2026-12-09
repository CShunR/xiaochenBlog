var express = require("express");
const auth = require("../middleware/auth");
const limit = require("../middleware/limit");
const {
  addMessageService,
  findMessageByPageService,
  deleteMessageService
} = require("../service/messageService");
var router = express.Router();

// 添加留言或者评论（公开，限流中间件）
router.post("/", limit, async function(req, res, next){
    res.send(await addMessageService(req.body));
})

// 获取留言或者评论（公开）
router.get("/", async function(req, res, next){
    // 通过挂载前缀区分：/api/comment 为评论，/api/message 为留言
    const type = req.baseUrl.includes("comment") ? "comment" : "message";
    res.send(await findMessageByPageService(req.query, type));
})

// 删除留言或者评论（需要登录）
router.delete("/:id", auth, async function(req, res, next){
    res.send(await deleteMessageService(req.params.id));
})

module.exports = router;
