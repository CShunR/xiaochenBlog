// 排查数据库中旧年份（2020/2021）的时间戳与文本字段
require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const mysql = require('mysql2/promise');

const THRESHOLD = new Date('2026-01-01T00:00:00+08:00').getTime(); // 1767196800000
const OLD = /202[01]/;

(async () => {
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
  });

  const rows = async (sql) => (await conn.execute(sql))[0];

  console.log('===== 旧时间戳（< 2026-01-01） =====');
  for (const [tbl, col] of [['blog', 'createDate'], ['message', 'createDate']]) {
    const list = await rows(`SELECT id, ${col} ts FROM ${tbl}`);
    for (const r of list) {
      const ts = Number(r.ts);
      if (ts < THRESHOLD) {
        console.log(`${tbl}#${r.id}  ${r.ts}  ->  ${new Date(ts).toLocaleString('zh-CN')}`);
      }
    }
  }

  console.log('\n===== 文本字段含 2020/2021 =====');
  const textChecks = [
    ['blog', 'id', ['thumb', 'title']],
    ['banner', 'id', ['midImg', 'bigImg']],
    ['demo', 'id', ['thumb', 'name', 'url', 'github', 'description']],
    ['upload', 'id', ['url']],
    ['about', 'id', ['selfEvaluation', 'skills', 'experiences', 'projects', 'education']],
  ];
  for (const [tbl, pk, cols] of textChecks) {
    const list = await rows(`SELECT ${pk}, ${cols.join(', ')} FROM ${tbl}`);
    for (const r of list) {
      for (const c of cols) {
        const v = r[c];
        if (v && OLD.test(String(v))) {
          const hit = String(v).match(/.{0,12}202[01].{0,18}/g);
          console.log(`${tbl}#${r[pk]}.${c}: ${JSON.stringify(hit)}`);
        }
      }
    }
  }

  await conn.end();
})().catch((e) => { console.error(e.message); process.exit(1); });
