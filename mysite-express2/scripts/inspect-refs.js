// 统计 DB 中对旧命名图片的引用
require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const mysql = require('mysql2/promise');
const OLD = /202[01][0-9-]*[0-9]/;

(async () => {
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST, port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER, password: process.env.DB_PASS, database: process.env.DB_NAME,
  });
  const targets = [
    ['blog', ['thumb', 'htmlContent']],
    ['banner', ['midImg', 'bigImg']],
    ['demo', ['thumb']],
    ['upload', ['url']],
  ];
  for (const [tbl, cols] of targets) {
    const [rows] = await conn.execute(`SELECT id, ${cols.join(',')} FROM ${tbl}`);
    for (const r of rows) {
      for (const c of cols) {
        const v = r[c];
        if (v && OLD.test(String(v))) {
          const files = String(v).match(/[\/\w-]*202[01][0-9-]+\w*\.(png|jpe?g|gif|svg)/g);
          if (files) console.log(`${tbl}#${r.id}.${c} ->`, files);
        }
      }
    }
  }
  await conn.end();
})().catch((e) => { console.error(e.message); process.exit(1); });
