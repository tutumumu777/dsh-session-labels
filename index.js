import { homedir } from 'node:os';
import { join } from 'node:path';
import { openStore, invalid } from './lib/store.js';
import { catalog, staleSessionIds } from './lib/sessions.js';
import { autoAssignDefaultTag, isBlankBoundary } from './lib/default-tag.js';

export const name = 'session-labels';
export const ROUTE = '/dsh-session-labels/api';
// DSH 0.2.3 起 WebServer 先按路由准入（默认 required），handler 第三个参数就是准入的 Peer；
// 此时再调 connection.admit 还得另外注入 connection.authentication，所以直接认这个 Peer。旧版不传 Peer，仍自己 admit。
export function authorize(ctx, req, peer) {
  if (peer !== undefined) {
    if (peer?.principal?.kind !== 'owner') throw invalid('仅限已认证的 owner', 403, 'owner-only');
    return;
  }
  const connection = ctx.get('connection');
  if (!connection?.admit) throw invalid('认证服务不可用', 503, 'auth-unavailable');
  const admission = connection.admit(req);
  if (!admission || 'rejection' in admission || admission.peer?.principal?.kind !== 'owner') throw invalid('仅限已认证的 owner', 403, 'owner-only');
}
async function body(req) {
  if (!String(req.headers['content-type'] ?? '').toLowerCase().startsWith('application/json')) throw invalid('只接受 application/json', 415, 'json-only');
  let size = 0;
  const chunks = [];
  for await (const chunk of req) {
    size += chunk.length;
    if (size > 16384) throw invalid('请求体过大', 413, 'body-too-large');
    chunks.push(chunk);
  }
  try { return JSON.parse(Buffer.concat(chunks).toString('utf8')); }
  catch { throw invalid('JSON 格式错误', 400, 'json-invalid'); }
}
export function handler(ctx, store) {
  const home = process.env.DSH_HOME || join(homedir(), '.dsh');
  return async (req, res, peer) => {
    let status = 200, payload;
    try {
      authorize(ctx, req, peer);
      if (req.method === 'GET') payload = store.snapshot();
      else if (req.method === 'POST') {
        const command = await body(req);
        // 清理范围由 Host 自行核对，不信任浏览器传上来的“哪些会话已删除/已归档”。
        if (command?.op === 'prune') {
          if (typeof command.id !== 'string') throw invalid('标签 ID 缺失', 400, 'tag-id-missing');
          const state = store.snapshot();
          const target = state.tags.find(tag => tag.id === command.id);
          if (!target) throw invalid('标签已不存在，请刷新后重试', 404, 'tag-missing');
          const ids = Object.keys(state.assignments).filter(id => state.assignments[id].includes(command.id));
          const meta = catalog(home, ids);
          const stale = new Set(staleSessionIds(home, ids, meta.archived));
          payload = stale.size ? store.mutate({ op: 'prune', id: command.id, sessionIds: [...stale] }) : state;
          payload.pruned = stale.size;
        } else payload = store.mutate(command);
      }
      else throw invalid('不支持此请求方法', 405, 'method-not-allowed');
      if (payload && !payload.error) payload.sessions = catalog(home, Object.keys(payload.assignments || {}));
    } catch (error) {
      status = error.status ?? 500;
      payload = { error: status === 500 ? '标签存储读写失败，原数据未被覆盖。请检查磁盘与 Host 日志。' : error.message,
        ...(status === 500 ? { code: 'storage-failed' } : error.code ? { code: error.code } : {}) };
      if (status === 500) console.error('[dsh-session-labels]', error);
    }
    res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
    res.end(JSON.stringify(payload));
  };
}
export function apply(ctx) {
  const store = openStore(join(process.env.DSH_HOME || join(homedir(), '.dsh'), 'session-labels', 'labels.sqlite'));
  ctx.effect(() => () => store.close(), 'dsh-session-labels: store');
  ctx.on('agent/created', ({ agent, source } = {}) => {
    try {
      // 界面的「新会话」可能复用已存在的空白会话（走 resume，不是 startup）。
      let blank = false;
      if (source === 'resume') {
        try {
          const agents = ctx.get?.('agents');
          blank = isBlankBoundary(agents?.turnBoundaryOf?.(agent.session));
        } catch { /* 读不到投影时只按 startup 处理 */ }
      }
      autoAssignDefaultTag(store, agent?.session, source, { blank });
    }
    catch (error) { console.error('[dsh-session-labels] 新会话默认标签写入失败', error); }
  });
  ctx.inject(['webServer', 'connection'], scoped => {
    scoped.effect(() => {
      const stop = scoped.webServer.register({ kind: 'exact', path: ROUTE, handler: handler(scoped, store) });
      return () => stop();
    });
  });
}
