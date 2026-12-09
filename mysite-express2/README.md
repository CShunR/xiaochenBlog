# mysite-express2 博客后台（Express + Sequelize / MySQL）

本目录是由原 Egg.js 后台（`mysite-egg-server`）迁移而来的纯 Node 后台，
Web 框架使用 Express，数据库使用 MySQL（Sequelize ORM）。
对外接口路径、请求参数、响应结构与原 Egg 版本保持一致，前端（`mysite-vue`、`mysite-vue-admin-template-master`）无需改动。

> 原 Egg 版用 MongoDB，本版用 MySQL（Sequelize ORM）。MongoDB `mysite` 库的数据已通过
> `scripts/migrate-mongo-to-mysql.js` 迁入 MySQL `mysite2` 库（9 张表，数据与关联已核对一致）。
> 首次启动会自动建表；当某张表为空时才写入初始管理员、首页标语、关于我、全局设置等基础数据，已有数据不会被覆盖。

## 一、环境要求

- Node.js 16 及以上（本机 v22 已验证可加载）
- MySQL 5.7 / 8.x，本机端口 3306

## 二、首次启动步骤

1. **创建数据库**（库名默认 `mysite2`，字符集 utf8mb4）：

   ```sql
   CREATE DATABASE mysite2 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
   ```

2. **修改数据库账号密码**：打开根目录 `.env`，把 `DB_USER`、`DB_PASS` 改成本机 MySQL 的真实账号密码：

   ```env
   PORT=7001
   DB_NAME=mysite2
   DB_USER=root
   DB_PASS=你的MySQL密码
   DB_HOST=localhost
   JWT_SECRET=duyi
   SESSION_SECRET=duyi
   ```

3. **安装依赖**：在本目录打开终端，执行：

   ```bash
   npm install
   ```

4. **启动后台**：

   ```bash
   npm start
   ```

   启动成功后控制台输出 `服务器端已启动，监听 7001 端口...`，接口地址为 `http://127.0.0.1:7001`。

5. **管理员账号**：

   - 已从 MongoDB 迁移的账号：账号 `admin`，密码 `359907`（密码以 md5 哈希存库，与原系统一致）。
   - 若数据库被清空、由 `db.js` 重新初始化，则默认账号 `admin`，密码 `123456`。

前端两个工程的代理目标均为 `http://127.0.0.1:7001`，与本后台端口一致，直接启动前端即可联调。

- 前台 `mysite-vue`：`npm run serve`，默认端口 8081。
- 管理后台 `mysite-vue-admin-template-master`：`npm run dev`，默认端口 9528（端口被占用时自动顺延到 9529），访问路径 `/admin/`。

## 二·五、MongoDB → MySQL 数据迁移

迁移脚本：`scripts/migrate-mongo-to-mysql.js`（可重复执行：先清空目标表再灌入）。

- 前置条件：本机 MongoDB 仍在 `127.0.0.1:27017` 运行，库名 `mysite`；`.env` 中 MySQL 连接可用。
- 执行：在本目录运行 `node scripts/migrate-mongo-to-mysql.js`。脚本会先 `CREATE DATABASE IF NOT EXISTS mysite2`，再由 Sequelize 建表并灌入数据。

集合 → 表映射与迁移条数：

| MongoDB 集合 | MySQL 表 | 条数 | 说明 |
| --- | --- | --- | --- |
| admins | admin | 1 | 登录密码已是 md5 哈希，直接照搬，不二次加密 |
| abouts | about | 1 | 旧版仅迁移外链 url；新简历结构化字段（基础信息 / 技术栈 / 经历 / 项目 / 教育）由后台维护 |
| banner | banner | 3 | 首页标语 |
| blogType | blogtype | 6 | 文章分类（物理表名小写） |
| blog | blog | 13 | `categoryId` 由 ObjectId 转为新分类自增 id；`toc` 数组序列化入库；`createDate` 时间戳转字符串 |
| messages | message | 23 | 其中评论 1 条（`blogId` 非空）、留言 22 条（`blogId` 为空）；`blogId` 转为新文章自增 id |
| project | demo | 3 | `description` 数组序列化入库 |
| setting | setting | 1 | 取用户自定义的 `setting` 集合；旧默认 `settings` 不迁移 |
| upload | upload | 4 | 外链图片记录 |

关联转换顺序：先迁分类建立 ObjectId→id 映射，再迁文章，最后迁留言/评论；无孤立引用。

## 三、目录分层

```
bin/www              进程启动入口（读取端口，创建 HTTP 服务）
app.js               Express 应用：中间件、路由挂载、统一错误处理
.env                 环境变量：端口、数据库连接、JWT / session 秘钥
middleware/
  auth.js            登录鉴权：解析 Bearer token，挂载 req.user
  limit.js           评论/留言限流：60 秒 3 次，超限锁定 300 秒
routes/              路由层：接收请求参数，调用对应 service，返回响应
service/             业务层：参数校验、业务规则、组装响应数据
dao/                 数据访问层：与数据库打交道
  model/             Sequelize 数据模型（表结构）
  dbConnect.js       Sequelize 连接实例
  db.js              表结构同步 + 基础初始数据
utils/
  tool.js            响应包装、token 解析、multer 上传、markdown TOC
  errors.js          自定义业务错误（401 / 406 / 413 / 500 等）
public/              静态资源：avatar（默认头像）、uploads（新本地上传）、upload（历史迁移图片）、images（配图）
```

调用链：`routes → service → dao(model) → MySQL`。

## 四、接口清单（与原 Egg 一一对应）

| 方法 | 路径 | 鉴权 | 说明 |
| --- | --- | --- | --- |
| POST | /api/admin/login | 公开（验证码） | 登录，成功后响应头 `authentication` 返回 token |
| GET  | /api/admin/whoami | 是 | 获取当前登录管理员 |
| PUT  | /api/admin | 是 | 修改账号 / 密码 |
| GET  | /api/setting | 公开 | 获取全局设置 |
| PUT  | /api/setting | 是 | 修改全局设置 |
| POST | /api/blogtype | 是 | 新增文章分类 |
| PUT  | /api/blogtype/:id | 是 | 修改文章分类 |
| DELETE | /api/blogtype/:id | 是 | 删除文章分类 |
| GET  | /api/blogtype | 公开 | 分类列表（按 order 排序） |
| GET  | /api/blogtype/:id | 公开 | 获取单个分类 |
| POST | /api/blog | 是 | 新增文章 |
| PUT  | /api/blog/:id | 是 | 修改文章 |
| DELETE | /api/blog/:id | 是 | 删除文章（连带删除其评论） |
| GET  | /api/blog | 公开 | 文章分页列表（支持 categoryid、keyword） |
| GET  | /api/blog/:id | 公开 | 文章详情（未登录访问时浏览量 +1） |
| GET  | /res/captcha | 公开 | 获取 SVG 登录验证码 |
| POST | /api/upload | 是 | 本地上传图片（字段名 file，上限 2MB） |
| POST | /api/uploadURL | 公开 | 保存外链图片地址 |
| GET  | /api/upload | 公开 | 已上传图片列表 |
| DELETE | /api/upload/:id | 公开 | 删除图片（记录 + 服务器文件） |
| POST | /api/comment | 公开（限流） | 发表评论 |
| DELETE | /api/comment/:id | 是 | 删除评论（回退文章评论数） |
| GET  | /api/comment | 公开 | 评论分页（可按 blogid 过滤） |
| POST | /api/message | 公开（限流） | 发表留言 |
| DELETE | /api/message/:id | 是 | 删除留言 |
| GET  | /api/message | 公开 | 留言分页 |
| GET  | /api/about | 公开 | 获取简历（基础信息 + skills/experiences/projects/education 数组 + 自我评价） |
| POST | /api/about | 是 | 整包覆盖保存简历 |
| POST | /api/project | 是 | 新增项目 |
| PUT  | /api/project/:id | 是 | 修改项目 |
| DELETE | /api/project/:id | 是 | 删除项目 |
| GET  | /api/project | 公开 | 项目列表 |
| POST | /api/banner | 是 | 设置首页标语（全量覆盖） |
| GET  | /api/banner | 公开 | 首页标语列表 |

### 响应结构

统一包装为：

```json
{ "code": 0, "msg": "", "data": {} }
```

- `code = 0`：成功；其他为错误码（401 未登录、406 校验/限流错误、404 无资源、500 服务器错误）。
- 登录成功时 token 通过响应头 `authentication` 返回，后续请求放在请求头 `Authorization: Bearer <token>`。

## 五、常见问题

- **启动报 `Access denied for user 'root'@'localhost'`**：`.env` 里的数据库账号密码与本机 MySQL 不一致，改成真实密码即可。
- **启动报数据库不存在**：先按上文创建 `mysite2` 库，再启动。
- **验证码对不上**：依赖 session，需保证浏览器与后端同源（通过前端代理访问），不要直接跨域调接口。
- **上传图片访问不到**：新本地上传文件存放在 `public/static/uploads`，通过 `/static/uploads/文件名` 访问。
- **历史文章/项目图片显示裂图**：数据库里历史图片路径为 `/static/upload/<文件名>`（单数），对应目录 `public/static/upload/`。这些历史图片实体原本在已删除的旧 Egg 后台目录中，本机无副本；如需恢复显示，把备份找回的图片按原文件名放入 `public/static/upload/` 即可，路径无需改动。
- **请求不存在的资源 id**：详情、修改、删除接口在记录不存在时返回 `406`，不再抛 500；首页标语（banner）全量覆盖前会校验入参为非空数组，空请求不会清空整表；修改管理员时会先校验账号、旧密码、新密码完整，避免对空值做加密报错。
