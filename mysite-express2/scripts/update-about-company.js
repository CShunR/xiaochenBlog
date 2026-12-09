// 修改实习经历公司名（about.experiences[0].company）
// 用法：node scripts/update-about-company.js          # dry-run
//       node scripts/update-about-company.js --apply
require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const mysql = require('mysql2/promise');

const NEW_COMPANY = '衣畅（杭州）网络有限公司拱墅区分公司';
const APPLY = process.argv.includes('--apply');

(async () => {
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST, port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER, password: process.env.DB_PASS, database: process.env.DB_NAME,
  });
  const [rows] = await conn.execute('SELECT id, experiences FROM about ORDER BY id');
  for (const r of rows) {
    let exps = typeof r.experiences === 'string' ? JSON.parse(r.experiences) : r.experiences;
    const old = exps.map((e) => e.company);
    exps[0].company = NEW_COMPANY;
    console.log('旧公司:', old);
    console.log('新公司:', exps.map((e) => e.company));
    console.log('其余字段不变:', JSON.stringify(exps, null, 2));
    if (APPLY) {
      await conn.execute('UPDATE about SET experiences = ? WHERE id = ?', [JSON.stringify(exps), r.id]);
    }
  }
  console.log(APPLY ? '\n已写库。' : '\n[dry-run] 未写库；加 --apply 执行。');
  await conn.end();
})().catch((e) => { console.error(e.message); process.exit(1); });
