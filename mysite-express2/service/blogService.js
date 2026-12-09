const { validate } = require("validate.js");
const { addBlogDao, findBlogByPageDao, findBlogByIdDao, updateBlogDao, deleteBlogDao } = require("../dao/blogDao");
const { addBlogToType, findOneBlogTypeDao } = require("../dao/blogTypeDao");
const { deleteMessageByBlogIdDao } = require("../dao/messageDao");
const blogTypeModel = require("../dao/model/blogTypeModel");
const { ValidationError, NotFoundError } = require("../utils/errors");
const { formatResponse, handleDataPattern, handleTOC } = require("../utils/tool");

// 扩展验证规则：校验文章分类是否存在
validate.validators.categoryIdIsExist = async function (value) {
    const blogTypeInfo = await blogTypeModel.findByPk(value);
    if (blogTypeInfo) {
        return;
    }
    return "CategoryId Is Not Exist";
}

// 添加博客
module.exports.addBlogService = async function (newBlogInfo) {
    // 首先处理 TOC 目录
    newBlogInfo = handleTOC(newBlogInfo);

    // 将处理好的 TOC 格式转为字符串存入数据库
    newBlogInfo.toc = JSON.stringify(newBlogInfo.toc);

    // 初始化新文章的其他信息
    newBlogInfo.scanNumber = 0; // 阅读量初始化为 0
    newBlogInfo.commentNumber = 0; // 评论数初始化为 0 

    // 定义验证规则
    const blogRule = {
        title: {
            presence: { allowEmpty: false },
            type: "string"
        },
        description: {
            presence: { allowEmpty: true },
            type: "string"
        },
        toc: {
            presence: { allowEmpty: true },
            type: "string"
        },
        htmlContent: {
            presence: { allowEmpty: false },
            type: "string"
        },
        thumb: {
            presence: { allowEmpty: true },
            type: "string"
        },
        scanNumber: {
            presence: { allowEmpty: false },
            type: "integer"
        },
        commentNumber: {
            presence: { allowEmpty: false },
            type: "integer"
        },
        createDate: {
            presence: { allowEmpty: false },
            type: "integer"
        },
        categoryId: {
            presence: true,
            type: "integer",
            categoryIdIsExist: true
        }
    }

    // 异步验证（扩展规则里涉及数据库查询）
    try {
        await validate.async(newBlogInfo, blogRule);
        const data = await addBlogDao(newBlogInfo); // 进行新增
        // 文章新增后，对应分类的文章数量自增
        await addBlogToType(newBlogInfo.categoryId);
        return formatResponse(0, "", data);
    } catch (e) {
        // 验证未通过
        throw new ValidationError("数据验证失败");
    }
}

// 根据分页来查询博客
module.exports.findBlogByPageService = async function (pageInfo) {
    const data = await findBlogByPageDao(pageInfo);
    const rows = handleDataPattern(data.rows);
    // 针对 TOC 做还原操作
    rows.forEach(it => {
        it.toc = JSON.parse(it.toc);
    });
    return formatResponse(0, "", {
        "total": data.count,
        "rows": rows
    })
}

// 根据 id 获取某一篇博文
module.exports.findBlogByIdService = async function (id, auth) {
    const data = await findBlogByIdDao(id);
    if (!data) throw new NotFoundError();
    // 还原 TOC 数组
    data.dataValues.toc = JSON.parse(data.dataValues.toc);
    // 根据 auth 是否有值来决定浏览数是否要自增
    if (!auth) {
        data.scanNumber++;
        await data.save();
    }
    return formatResponse(0, "", data.dataValues);
}

// 修改一篇博文
module.exports.updateBlogService = async function (id, newBlogInfo) {
    // 正文内容有改变时，需要重新处理 TOC 目录
    if (newBlogInfo.htmlContent) {
        newBlogInfo = handleTOC(newBlogInfo);
        newBlogInfo.toc = JSON.stringify(newBlogInfo.toc);
    }

    // 文章分类若有修改，旧分类文章数自减，新分类文章数自增
    const oldBlog = await findBlogByIdDao(id);
    if (!oldBlog) throw new NotFoundError();
    const oldBlogInfo = oldBlog.dataValues;

    if (newBlogInfo.categoryId !== oldBlogInfo.categoryId) {
        // 旧分类存在才自减，避免分类已被删除时读到 null 报错
        if (oldBlogInfo.categoryId != null) {
            const oldBlogType = await findOneBlogTypeDao(oldBlogInfo.categoryId);
            if (oldBlogType) {
                oldBlogType.articleCount--;
                await oldBlogType.save();
            }
        }
        // 新分类存在才自增，避免传了不存在的分类 id 时读到 null 报错
        if (newBlogInfo.categoryId != null) {
            const newBlogType = await findOneBlogTypeDao(newBlogInfo.categoryId);
            if (newBlogType) {
                newBlogType.articleCount++;
                await newBlogType.save();
            }
        }
    }

    const { dataValues } = await updateBlogDao(id, newBlogInfo);
    return formatResponse(0, "", dataValues);
}

// 删除一篇博文
module.exports.deleteBlogService = async function (id) {
    const data = await findBlogByIdDao(id);
    if (!data) throw new NotFoundError();
    // 对应分类下的文章数量自减（分类可能已被删除，判空处理）
    const categoryInfo = await findOneBlogTypeDao(data.dataValues.categoryId);
    if (categoryInfo) {
        categoryInfo.articleCount--;
        await categoryInfo.save();
    }
    // 该文章下的评论一并删除
    await deleteMessageByBlogIdDao(id);
    // 删除文章
    await deleteBlogDao(id);
    return formatResponse(0, "", true);
}
