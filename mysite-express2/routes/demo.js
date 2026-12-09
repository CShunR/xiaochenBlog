var express = require("express");
const auth = require("../middleware/auth");
const {
  addDemoService,
  findAllDemoService,
  updateDemoService,
  deleteDemoService
} = require("../service/demoService");
var router = express.Router();

// 获取项目（公开）
router.get("/", async function(req, res, next){
    res.send(await findAllDemoService())
})

// 新增项目（需要登录）
router.post("/", auth, async function(req, res, next){
    res.send(await addDemoService(req.body));
})

// 修改项目（需要登录）
router.put("/:id", auth, async function(req, res, next){
    res.send(await updateDemoService(req.params.id, req.body));
})

// 删除项目（需要登录）
router.delete("/:id", auth, async function(req, res, next){
    res.send(await deleteDemoService(req.params.id));
})

module.exports = router;
