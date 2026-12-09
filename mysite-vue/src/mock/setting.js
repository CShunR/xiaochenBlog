import Mock from "mockjs";

import qq from "@/assets/qq.png";
import weixin from "@/assets/weixin.png";
Mock.mock("/api/setting", "get", function (){
  return {
    code: 0,
    msg: "",
    data: {
      avatar: "https://emoji.cdn.bcebos.com/yige-aigc/index_aigc/final/toolspics/1.png",
      siteTitle: "我的个人空间",
      github: "https://github.com/DuYi-Edu",
      qq: "1073639976",
      qqQrCode: qq,
      weixin: "Echo",
      weixinQrCode: weixin,
      mail: "1073639976@qq.com",
      icp: "浙ICP备17001719号",
      githubName: "Echo0603",
      favicon: "http://mdrs.yuanjin.tech/Fs4CDlC6mwe_WXLMIiXcmSJLHO4f",
    },
  }
});


