// 提取文章正文里所有外链图床图片 URL 与 alt
require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const mysql = require('mysql2/promise');

(async () => {
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST, port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER, password: process.env.DB_PASS, database: process.env.DB_NAME,
  });
  const [rows] = await conn.execute("SELECT id, htmlContent FROM blog WHERE htmlContent LIKE '%yuanjin.tech%'");
  const urls = new Set();
  for (const r of rows) {
    const imgs = [...r.htmlContent.matchAll(/<img[^>]*src="([^"]+)"[^>]*alt="([^"]*)"[^>]*>/g)];
    console.log(`\n=== blog#${r.id}  共 ${imgs.length} 张 ===`);
    for (const m of imgs) {
      urls.add(m[1]);
      console.log(m[1], '| alt=', m[2]);
    }
  }
  console.log('\n唯一 URL 数:', urls.size);
  await conn.end();
})().catch((e) => { console.error(e.message); process.exit(1); });
