// 修改「关于我」工作经历：
//   公司 -> 杭州莱房网络科技有限公司
//   职位「前端开发工程师」-> 前端开发工程师（实习）
// 仅命中 role 含「前端开发工程师」的条目；已含「实习」的不重复追加。
// 用法：node update-about-work.js          # dry-run，只打印不写库
//       node update-about-work.js --apply  # 真正写库
require('dotenv').config({
  path: process.env.DOTENV_PATH || require('path').join(__dirname, '..', '.env'),
});
const mysql = require('mysql2/promise');

const NEW_COMPANY = '杭州莱房网络科技有限公司';
const NEW_ROLE = '前端开发工程师（实习）';
const APPLY = process.argv.includes('--apply');

(async () => {
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
  });
  const [rows] = await conn.execute('SELECT id, experiences FROM about ORDER BY id');

  for (const r of rows) {
    let exps = typeof r.experiences === 'string' ? JSON.parse(r.experiences) : r.experiences;
    if (!Array.isArray(exps)) continue;

    let changed = false;
    exps.forEach((e) => {
      if (e && typeof e.role === 'string' && e.role.includes('前端开发工程师')) {
        console.log(`[id=${r.id}] 旧公司: ${e.company}`);
        console.log(`[id=${r.id}] 旧职位: ${e.role}`);
        e.company = NEW_COMPANY;
        if (!e.role.includes('实习')) e.role = NEW_ROLE;
        console.log(`[id=${r.id}] 新公司: ${e.company}`);
        console.log(`[id=${r.id}] 新职位: ${e.role}`);
        changed = true;
      }
    });

    if (changed && APPLY) {
      await conn.execute('UPDATE about SET experiences = ? WHERE id = ?', [
        JSON.stringify(exps),
        r.id,
      ]);
      console.log(`[id=${r.id}] 已写库`);
    } else if (changed) {
      console.log(`[id=${r.id}] [dry-run] 未写库；加 --apply 执行`);
    }
  }

  await conn.end();
})().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
