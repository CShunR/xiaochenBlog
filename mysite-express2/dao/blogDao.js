const { Op } = require("sequelize");
const blogModel = require("./model/blogModel");
const blogTypeModel = require("./model/blogTypeModel");

// 添加博客
module.exports.addBlogDao = async function (newBlogInfo) {
    const { dataValues } = await blogModel.create(newBlogInfo);
    return dataValues;
}

// 根据分页信息来查询博客（支持分类筛选、关键词搜索，列表不返回正文 htmlContent）
module.exports.findBlogByPageDao = async function (pageInfo) {
    const page = pageInfo.page * 1 || 1;
    const limit = pageInfo.limit * 1 || 10;
    const where = {};

    if (pageInfo.categoryid && pageInfo.categoryid !== "-1" && pageInfo.categoryid != -1) {
        where.categoryId = pageInfo.categoryid * 1;
    }
    if (pageInfo.keyword) {
        const keyword = `%${pageInfo.keyword.trim()}%`;
        where[Op.or] = [
            { title: { [Op.like]: keyword } },
            { description: { [Op.like]: keyword } }
        ];
    }

    return await blogModel.findAndCountAll({
        where,
        include: [
            { model: blogTypeModel, as: "category" }
        ],
        attributes: { exclude: ["htmlContent"] },
        offset: (page - 1) * limit,
        limit,
        order: [["createDate", "DESC"]]
    });
}

// 根据 id 获取其中一篇文章
module.exports.findBlogByIdDao = async function(id){
    return await blogModel.findByPk(id, {
        include: [
            { model: blogTypeModel, as: "category" }
        ]
    })
}

// 修改一篇博文
module.exports.updateBlogDao = async function(id, newBlogInfo){
    await blogModel.update(newBlogInfo, { where: { id } });
    return await blogModel.findByPk(id);
}

// 删除一篇博客
module.exports.deleteBlogDao = async function(id){
    return await blogModel.destroy({ where: { id } });
}

// 该方法根据博客类别 id，统计对应该博客类型 id 的博文数量
module.exports.blogCountByBlogType = async function(categoryId){
    return await blogModel.count({ where: { categoryId } });
}
