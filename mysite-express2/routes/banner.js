var express = require("express");
const auth = require("../middleware/auth");
var router = express.Router();
const { findBannerService, updateBannerService } = require("../service/bannerService");

// 获取首页标语（公开）
router.get("/", async function(req, res, next){
    res.send(await findBannerService());
})

// 设置首页标语（需要登录）
router.post("/", auth, async function(req, res, next){
    res.send(await updateBannerService(req.body));
})

module.exports = router;
