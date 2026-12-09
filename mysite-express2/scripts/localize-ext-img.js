// 将文章正文中 yuanjin.tech 外链图下载到本地 static/upload，文件名与 alt 年份 2021 -> 2026
// 服务器上运行：node scripts/localize-ext-img.js [--apply]
require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const mysql = require('mysql2/promise');
const http = require('http');
const fs = require('fs');
const path = require('path');

const APPLY = process.argv.includes('--apply');
const PUBLIC_DIR = path.join(__dirname, '..', 'public', 'static', 'upload');
const HOST_RE = /mdrs\.yuanjin\.tech\/img\//g;

function download(url, dest) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      if (res.statusCode !== 200) { reject(new Error(`HTTP ${res.statusCode} ${url}`)); return; }
      const chunks = [];
      res.on('data', (c) => chunks.push(c));
      res.on('end', () => { fs.writeFileSync(dest, Buffer.concat(chunks)); resolve(); });
    }).on('error', reject);
  });
}

(async () => {
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST, port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER, password: process.env.DB_PASS, database: process.env.DB_NAME,
  });

  const [rows] = await conn.execute("SELECT id, htmlContent FROM blog WHERE htmlContent LIKE '%yuanjin.tech%'");
  for (const r of rows) {
    let html = r.htmlContent;
    const urls = [...new Set([...html.matchAll(/http:\/\/mdrs\.yuanjin\.tech\/img\/([0-9]+\.(?:png|jpe?g|gif))/g)].map(m => m[0]))];
    console.log(`\nblog#${r.id} 外链图 ${urls.length} 张`);

    for (const url of urls) {
      const file = url.split('/').pop();
      const newFile = file.replace(/^2021/, '2026');
      const localPath = `/static/upload/${newFile}`;
      const dest = path.join(PUBLIC_DIR, newFile);
      if (APPLY) {
        if (!fs.existsSync(dest)) await download(url, dest);
      }
      html = html.split(url).join(localPath);
      console.log(`  ${file} -> ${newFile} (${APPLY ? '已下载' : 'dry-run'})`);
    }
    // alt 文本里的图片名年份 2021 -> 2026
    html = html.replace(/image-2021/g, 'image-2026');

    if (APPLY) {
      await conn.execute('UPDATE blog SET htmlContent = ? WHERE id = ?', [html, r.id]);
      console.log(`  blog#${r.id} 已回写`);
    }
  }

  console.log(APPLY ? '\n本地化完成。' : '\n[dry-run] 未下载未写库；加 --apply 执行。');
  await conn.end();
})().catch((e) => { console.error(e.message); process.exit(1); });
