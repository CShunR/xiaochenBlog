import request from "./request";

// 拉取简历：携带查看 token 时返回明文，否则后端返回脱敏数据（locked=true）
export function getAbout(token) {
  const headers = token ? { "X-About-Token": token } : {};
  return request.get("/api/about", { headers });
}

// 密码解锁：成功返回 { token, expiresIn }，失败由响应拦截器统一提示并返回 null
export function unlockAbout(password) {
  return request.post("/api/about/unlock", { password });
}
