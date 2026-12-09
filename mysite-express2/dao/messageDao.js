const blogModel = require("./model/blogModel");
const messageModel = require("./model/messageModel");
const { Op } = require("sequelize");

// 添加留言或者评论
module.exports.addMessageDao = async function(newMessage){
    const { dataValues } = await messageModel.create(newMessage);
    return dataValues;
}

// 分页获取留言或者评论
// type: 'comment' 评论（blogId 非空） | 'message' 留言（blogId 为空）
module.exports.findMessageByPageDao = async function(pageInfo, type){
    const page = pageInfo.page * 1 || 1;
    const limit = pageInfo.limit * 1 || 10;
    const offset = (page - 1) * limit;
    const include = [{ model: blogModel, as: 'blog' }];
    const order = [["createDate", "DESC"]];

    if (type === "comment") {
        if (pageInfo.blogid && pageInfo.blogid !== "all" && pageInfo.blogid != -1) {
            // 返回对应文章的评论
            return await messageModel.findAndCountAll({
                where: { blogId: pageInfo.blogid * 1 },
                include,
                offset,
                limit,
                order
            });
        }
        // 返回所有评论（blogId 非空）
        return await messageModel.findAndCountAll({
            where: { blogId: { [Op.ne]: null } },
            include,
            offset,
            limit,
            order
        });
    }

    // 留言：blogId 为 null
    return await messageModel.findAndCountAll({
        where: { blogId: null },
        include,
        offset,
        limit,
        order
    });
}

// 根据主键 id 查询一条留言/评论
module.exports.findOneMessageDao = async function(id){
    return await messageModel.findByPk(id, {
        include: [{ model: blogModel, as: 'blog' }]
    });
}

// 删除留言或者评论（传入 message 表主键 id）
module.exports.deleteMessageDao = async function(id){
    return await messageModel.destroy({ where: { id } });
}

// 删除评论（传入 blogId，文章被删除时连带清空其下评论）
module.exports.deleteMessageByBlogIdDao = async function(blogId){
    return await messageModel.destroy({ where: { blogId } });
}
