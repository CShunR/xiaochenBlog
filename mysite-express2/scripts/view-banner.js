require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const mysql = require('mysql2/promise');
(async () => {
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST, port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER, password: process.env.DB_PASS, database: process.env.DB_NAME,
  });
  const [rows] = await conn.execute('SELECT id, midImg, bigImg, title, description FROM banner ORDER BY id');
  for (const r of rows) console.log(JSON.stringify(r, null, 2));
  await conn.end();
})().catch((e) => { console.error(e.message); process.exit(1); });
