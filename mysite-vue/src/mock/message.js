import Mock  from "mockjs";
import qs from "querystring";
//本地的五张图片
import img1 from "@/assets/image1.png";
import img2 from "@/assets/image2.png";
import img3 from "@/assets/image3.png";
import img4 from "@/assets/image4.png";
import img5 from "@/assets/image5.png";

//mock提交留言板
Mock.mock("/api/message", "post", {
    code: 0,
    msg: "",
    data: {
        id: "@guid",
        nickname: "@cname",
        content: "@cparagraph(1,10)",
        createDate: Date.now(),
        "avatar|1": [
            img1,
            img2,
            img3,
            img4,
            img5,
        ],
    }
})

//获取评论列表
Mock.mock(/^\/api\/message\/?(\?.+)?$/, "get", function(option){
// option.url 是完整地址（如 /api/message?page=2&limit=10），
// 直接丢给 qs.parse 会把第一段解析成 "/api/message?page" 这个键，page 就丢了；
// 所以要先截掉 ? 前面的路径
const query = qs.parse(option.url.split("?")[1] || "");

    return Mock.mock({
        code: 0,
        msg: "",
        data: {
            total: 52,
            [`rows|${query.limit || 10}`]: [
                {
                    id: "@guid",
                    nickname: "@cname",
                    content: "@cparagraph(1,10)",
                    createDate: Date.now(),
                    "avatar|1": [
                        img1,
                        img2,
                        img3,
                        img4,
                        img5,
                    ],
                }
            ],
        }
    })
})
