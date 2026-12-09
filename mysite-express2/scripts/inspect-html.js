// 补查文章正文/目录里是否含 2020/2021 旧年份
require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const mysql = require('mysql2/promise');
const OLD = /202[01]/;

(async () => {
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST, port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER, password: process.env.DB_PASS, database: process.env.DB_NAME,
  });
  const [list] = await conn.execute('SELECT id, thumb, toc, htmlContent FROM blog');
  for (const r of list) {
    for (const c of ['thumb', 'toc', 'htmlContent']) {
      const v = r[c];
      if (v && OLD.test(String(v))) {
        const hit = String(v).match(/.{0,10}202[01].{0,16}/g);
        console.log(`blog#${r.id}.${c}:`, JSON.stringify(hit.slice(0, 5)));
      }
    }
  }
  await conn.end();
})().catch((e) => { console.error(e.message); process.exit(1); });
