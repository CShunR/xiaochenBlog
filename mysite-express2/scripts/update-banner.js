// 对齐首页轮播文字与图片内容
// 用法：node scripts/update-banner.js          # dry-run
//       node scripts/update-banner.js --apply
require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const mysql = require('mysql2/promise');

const NEW = {
  1: { title: '塞尔达传说：旷野之息', description: '攀上山壁远眺云海，黄昏下辽阔的海拉鲁旷野' },
  2: { title: '旷野之息 · 四英杰', description: '伙伴们并肩而立，共同守护这片大地' },
  3: { title: '乡间夏日小径', description: '绿植围墙与红色邮筒，恬静清新的动漫乡间小路' },
};
const APPLY = process.argv.includes('--apply');

(async () => {
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST, port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER, password: process.env.DB_PASS, database: process.env.DB_NAME,
  });
  const [rows] = await conn.execute('SELECT id, title, description FROM banner ORDER BY id');
  for (const r of rows) {
    const n = NEW[r.id];
    console.log(`#${r.id}`);
    console.log(`  旧标题: ${r.title}`);
    console.log(`  旧描述: ${r.description}`);
    console.log(`  新标题: ${n.title}`);
    console.log(`  新描述: ${n.description}`);
    if (APPLY) {
      await conn.execute('UPDATE banner SET title = ?, description = ? WHERE id = ?', [n.title, n.description, r.id]);
    }
  }
  console.log(APPLY ? '\n已写库。' : '\n[dry-run] 未写库；加 --apply 执行。');
  await conn.end();
})().catch((e) => { console.error(e.message); process.exit(1); });
