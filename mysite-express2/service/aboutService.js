const { findAboutDao, saveAboutDao } = require('../dao/aboutDao');
const { formatResponse } = require("../utils/tool");

// 基础标量字段（字符串）
const SCALAR_FIELDS = [
    'name', 'gender', 'age', 'years', 'phone', 'email', 'qq', 'wechat', 'avatar', 'selfEvaluation'
];

// 结构化数组板块（存库时 JSON.stringify，读取时 JSON.parse）
const ARRAY_FIELDS = ['skills', 'experiences', 'projects', 'education'];

// 未解锁时需要脱敏的标量字段（姓名/年龄/联系方式/头像等个人信息）
const SENSITIVE_SCALAR_FIELDS = [
    'name', 'gender', 'age', 'years', 'phone', 'email', 'qq', 'wechat', 'avatar'
];

// 未解锁时需要整块隐藏的结构化板块（工作经历、教育背景）
const SENSITIVE_ARRAY_FIELDS = ['experiences', 'education'];

// 空简历默认结构，保证前端拿到的字段齐全
function emptyResume() {
    return {
        name: '', gender: '', age: '', years: '', phone: '',
        email: '', qq: '', wechat: '', avatar: '',
        selfEvaluation: '',
        skills: [], experiences: [], projects: [], education: []
    };
}

// 容错解析 JSON：已是数组/对象直接返回；解析失败回退到 fallback
function safeParse(value, fallback) {
    if (value == null) return fallback;
    if (typeof value !== 'string') return value;
    try {
        return JSON.parse(value);
    } catch (e) {
        return fallback;
    }
}

// 将数据库行组装成前端简历对象
function assemble(row) {
    const resume = emptyResume();
    if (!row) return resume;
    SCALAR_FIELDS.forEach(k => {
        resume[k] = row[k] == null ? '' : String(row[k]);
    });
    ARRAY_FIELDS.forEach(k => {
        resume[k] = safeParse(row[k], []);
    });
    // 旧版外链字段（兼容，前端新结构不依赖）
    resume.url = row.url == null ? '' : String(row.url);
    return resume;
}

// 脱敏：未输入查看密码时，敏感字段一律不下发明文（置空/清空数组），
// 并通过 locked=true 告诉前端渲染锁定占位。
// 技术栈、项目经验、自我评价等非个人身份信息保持公开。
function maskSensitive(resume) {
    const masked = { ...resume };
    SENSITIVE_SCALAR_FIELDS.forEach((k) => {
        masked[k] = '';
    });
    SENSITIVE_ARRAY_FIELDS.forEach((k) => {
        masked[k] = [];
    });
    masked.locked = true;
    return masked;
}

// 查询简历（公开）
// options.unlocked=true（携带有效查看 token 或管理员 token）时返回完整数据
module.exports.findAboutService = async function (options = {}) {
    const row = await findAboutDao();
    const resume = assemble(row);
    if (options.unlocked) {
        resume.locked = false;
        return formatResponse(0, "", resume);
    }
    return formatResponse(0, "", maskSensitive(resume));
}

// 保存简历（需登录）：整包覆盖写入单行
module.exports.updateAboutService = async function (info) {
    info = info || {};
    const payload = {};

    SCALAR_FIELDS.forEach(k => {
        payload[k] = info[k] == null ? '' : String(info[k]);
    });

    ARRAY_FIELDS.forEach(k => {
        const val = Array.isArray(info[k]) ? info[k] : [];
        payload[k] = JSON.stringify(val);
    });

    // 兼容旧版外链字段
    if (info.url != null) payload.url = String(info.url);

    const row = await saveAboutDao(payload);
    return formatResponse(0, "", assemble(row));
}
