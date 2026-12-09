// 替换简历项目里的旧站点地址链接
// 用法：node scripts/update-about-link.js          # dry-run
//       node scripts/update-about-link.js --apply
require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const mysql = require('mysql2/promise');

const OLD_HOST = '47.99.170.183';
const NEW_LINK = 'http://47.96.93.226';
const APPLY = process.argv.includes('--apply');

(async () => {
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST, port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER, password: process.env.DB_PASS, database: process.env.DB_NAME,
  });
  const [rows] = await conn.execute('SELECT id, projects FROM about ORDER BY id');
  for (const r of rows) {
    let projects = typeof r.projects === 'string' ? JSON.parse(r.projects) : r.projects;
    for (const p of projects) {
      if (p.link && p.link.includes(OLD_HOST)) {
        console.log('旧链接:', p.link);
        p.link = NEW_LINK;
        console.log('新链接:', p.link);
      }
    }
    console.log('其余字段不变:', JSON.stringify(projects, null, 2));
    if (APPLY) {
      await conn.execute('UPDATE about SET projects = ? WHERE id = ?', [JSON.stringify(projects), r.id]);
    }
  }
  console.log(APPLY ? '\n已写库。' : '\n[dry-run] 未写库；加 --apply 执行。');
  await conn.end();
})().catch((e) => { console.error(e.message); process.exit(1); });
