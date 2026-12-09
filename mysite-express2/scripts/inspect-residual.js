require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const mysql = require('mysql2/promise');
(async () => {
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST, port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER, password: process.env.DB_PASS, database: process.env.DB_NAME,
  });
  const [rows] = await conn.execute("SELECT id, htmlContent FROM blog WHERE htmlContent LIKE '%yuanjin.tech%'");
  for (const r of rows) {
    const idx = r.htmlContent.indexOf('yuanjin.tech');
    console.log(`blog#${r.id}:`, JSON.stringify(r.htmlContent.slice(Math.max(0, idx - 60), idx + 80)));
  }
  await conn.end();
})().catch((e) => { console.error(e.message); process.exit(1); });
