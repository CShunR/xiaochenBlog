const mysql = require('mysql2/promise');
(async () => {
  const c = await mysql.createConnection({ host: '127.0.0.1', port: 3306, user: 'root', password: '359907', database: 'mysite2' });
  const [r] = await c.execute('SELECT id, experiences FROM about');
  const e = JSON.parse(r[0].experiences);
  e[0].company = '衣畅（杭州）网络有限公司拱墅区分公司';
  await c.execute('UPDATE about SET experiences = ? WHERE id = ?', [JSON.stringify(e), r[0].id]);
  const [after] = await c.execute('SELECT experiences FROM about');
  console.log(after[0].experiences);
  await c.end();
})().catch((err) => { console.error(err.message); process.exit(1); });
