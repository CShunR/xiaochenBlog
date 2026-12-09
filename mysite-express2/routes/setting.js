var express = require("express");
const auth = require("../middleware/auth");
const { findSettingService, updateSettingService } = require("../service/settingService");
var router = express.Router();

// 获取全局设置（公开）
router.get("/", async function(req, res, next){
    res.send(await findSettingService());
})

// 更新全局设置（需要登录）
router.put("/", auth, async function(req, res, next){
    res.send(await updateSettingService(req.body));
})

module.exports = router;
