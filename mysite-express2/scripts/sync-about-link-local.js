const mysql = require('mysql2/promise');
(async () => {
  const c = await mysql.createConnection({ host: '127.0.0.1', port: 3306, user: 'root', password: '359907', database: 'mysite2' });
  const [r] = await c.execute('SELECT id, projects FROM about');
  const projects = JSON.parse(r[0].projects);
  for (const p of projects) {
    if (p.link && p.link.includes('47.99.170.183')) p.link = 'http://47.96.93.226';
  }
  await c.execute('UPDATE about SET projects = ? WHERE id = ?', [JSON.stringify(projects), r[0].id]);
  const [after] = await c.execute('SELECT projects FROM about');
  console.log(after[0].projects);
  await c.end();
})().catch((err) => { console.error(err.message); process.exit(1); });
