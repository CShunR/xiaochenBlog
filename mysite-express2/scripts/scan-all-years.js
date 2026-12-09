// 全库扫描所有文本列中的 2020/2021 年份
require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const mysql = require('mysql2/promise');
const OLD = /202[01]/;

(async () => {
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST, port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER, password: process.env.DB_PASS, database: process.env.DB_NAME,
  });
  const [cols] = await conn.execute(
    "SELECT TABLE_NAME, COLUMN_NAME FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = ? AND DATA_TYPE IN ('varchar','text','longtext','mediumtext','char')",
    [process.env.DB_NAME]
  );
  let hit = 0;
  for (const { TABLE_NAME: t, COLUMN_NAME: c } of cols) {
    const [rows] = await conn.execute(`SELECT \`${c}\` AS v FROM \`${t}\` WHERE \`${c}\` LIKE '%202%'`);
    for (const r of rows) {
      const s = String(r.v || '');
      if (OLD.test(s)) {
        const m = s.match(/.{0,10}202[01].{0,16}/g);
        console.log(`${t}.${c}:`, JSON.stringify(m));
        hit++;
      }
    }
  }
  console.log(hit === 0 ? '\n全库无 2020/2021 残留。' : `\n共 ${hit} 处命中。`);
  await conn.end();
})().catch((e) => { console.error(e.message); process.exit(1); });
