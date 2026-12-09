// 将 2026 年之前的毫秒时间戳平移到 2026 年，保留月/日/时/分/秒
// 用法：node scripts/migrate-dates.js          # dry-run 仅打印
//       node scripts/migrate-dates.js --apply  # 真正写库
require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const mysql = require('mysql2/promise');

const THRESHOLD = new Date('2026-01-01T00:00:00+08:00').getTime();
const APPLY = process.argv.includes('--apply');

function shiftTo2026(ts) {
  const d = new Date(Number(ts));
  const nd = new Date(2026, d.getMonth(), d.getDate(), d.getHours(), d.getMinutes(), d.getSeconds());
  return nd.getTime();
}

(async () => {
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST, port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER, password: process.env.DB_PASS, database: process.env.DB_NAME,
  });

  for (const tbl of ['blog', 'message']) {
    const [rows] = await conn.execute(`SELECT id, createDate FROM ${tbl}`);
    for (const r of rows) {
      const ts = Number(r.createDate);
      if (ts < THRESHOLD) {
        const nts = shiftTo2026(ts);
        console.log(`${tbl}#${r.id}  ${r.createDate} (${new Date(ts).toLocaleString('zh-CN')})  ->  ${nts} (${new Date(nts).toLocaleString('zh-CN')})`);
        if (APPLY) {
          await conn.execute(`UPDATE ${tbl} SET createDate = ? WHERE id = ?`, [String(nts), r.id]);
        }
      }
    }
  }

  console.log(APPLY ? '\n已写库完成。' : '\n[dry-run] 未写库；加 --apply 执行。');
  await conn.end();
})().catch((e) => { console.error(e.message); process.exit(1); });
