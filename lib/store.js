import { DatabaseSync } from 'node:sqlite';
import { randomUUID } from 'node:crypto';
import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

export const emptyState = () => ({ version: 1, revision: 0, tags: [], assignments: {}, appearance: 'tint', multiEnabled: false, defaultEnabled: false, defaultTagId: null });
/** 首次安装（品牌新建库）时的预置标签和默认标签；已有标签库不会补写。 */
export const PRESET_TAGS = [
  { id: 'preset-p0', name: 'P0', color: '#CF222E' },
  { id: 'preset-p1', name: 'P1', color: '#BC4C00' },
  { id: 'preset-p2', name: 'P2', color: '#7C3AED' },
  { id: 'preset-p3', name: 'P3', color: '#0969DA' },
  { id: 'preset-p4', name: 'P4', color: '#6B7A1F' },
  { id: 'preset-p5', name: 'P5', color: '#64748B' },
];
export const presetState = () => ({ version: 1, revision: 0, tags: PRESET_TAGS.map(tag => ({ ...tag })), assignments: {}, appearance: 'tint', multiEnabled: false, defaultEnabled: true, defaultTagId: 'preset-p3' });
export function invalid(message, status = 400, code) { return Object.assign(new Error(message), { status, ...(code ? { code } : {}) }); }
const own = (object, key) => Object.prototype.hasOwnProperty.call(object, key);
function text(value, label, max = 64) {
  if (typeof value !== 'string' || !value.trim() || value.trim().length > max || /[\u0000-\u001f\u007f]/u.test(value)) throw invalid(`${label}须为 1–${max} 个有效字符`, 400, 'invalid-text');
  return value.trim();
}
function sessionId(value) {
  const id = text(value, '会话 ID', 256);
  if (['__proto__', 'constructor', 'prototype'].includes(id)) throw invalid('无效会话 ID', 400, 'session-id-invalid');
  return id;
}
function color(value) {
  if (typeof value !== 'string' || !/^#[\da-f]{6}$/i.test(value)) throw invalid('颜色须为 #RRGGBB', 400, 'color-invalid');
  return value.toUpperCase();
}
function tagName(state, value, except) {
  const name = text(value, '标签名称');
  if (state.tags.some(tag => tag.id !== except && tag.name.toLocaleLowerCase() === name.toLocaleLowerCase())) throw invalid('已有同名标签', 409, 'tag-duplicate');
  return name;
}
function findTag(state, id) {
  const tag = state.tags.find(tag => tag.id === id);
  if (!tag) throw invalid('标签已不存在，请刷新后重试', 404, 'tag-missing');
  return tag;
}
export function reduce(state, command, idFactory = randomUUID) {
  if (!command || typeof command !== 'object' || Array.isArray(command)) throw invalid('请求须为对象', 400, 'request-invalid');
  const next = structuredClone(state);
  switch (command.op) {
    case 'create': {
      if (next.tags.length >= 256) throw invalid('最多创建 256 个标签', 400, 'tag-limit');
      const tag = { id: idFactory(), name: tagName(next, command.name), color: color(command.color) };
      next.tags.push(tag);
      if (command.sessionId !== undefined) {
        const id = sessionId(command.sessionId);
        next.assignments[id] = next.multiEnabled === true
          ? [...(own(next.assignments, id) ? next.assignments[id] : []), tag.id]
          : [tag.id];
      }
      break;
    }
    case 'update': {
      const tag = findTag(next, command.id);
      // A stale editor must not overwrite another window's rename/recolor.
      if (command.expected && (tag.name !== command.expected.name || tag.color !== command.expected.color)) throw invalid('标签已在其他窗口修改，请刷新后再保存', 409, 'tag-conflict');
      tag.name = tagName(next, command.name, tag.id);
      tag.color = color(command.color);
      break;
    }
    case 'remove': {
      findTag(next, command.id);
      next.tags = next.tags.filter(tag => tag.id !== command.id);
      if (next.defaultTagId === command.id) { next.defaultTagId = null; next.defaultEnabled = false; }
      for (const [id, tags] of Object.entries(next.assignments)) {
        const kept = tags.filter(tag => tag !== command.id);
        if (kept.length) next.assignments[id] = kept;
        else delete next.assignments[id];
      }
      break;
    }
    case 'assign': {
      findTag(next, command.id);
      const id = sessionId(command.sessionId);
      if (typeof command.enabled !== 'boolean') throw invalid('enabled 须为布尔值', 400, 'enabled-invalid');
      const tags = new Set(own(next.assignments, id) ? next.assignments[id] : []);
      if (command.enabled) {
        if (next.multiEnabled === true) tags.add(command.id);
        else { tags.clear(); tags.add(command.id); }
      } else tags.delete(command.id);
      if (tags.size) next.assignments[id] = [...tags]; else delete next.assignments[id];
      break;
    }
    case 'clear': delete next.assignments[sessionId(command.sessionId)]; break;
    case 'prune': {
      findTag(next, command.id);
      if (!Array.isArray(command.sessionIds)) throw invalid('会话列表须为数组', 400, 'session-list-invalid');
      for (const value of new Set(command.sessionIds)) {
        const id = sessionId(value);
        if (!own(next.assignments, id)) continue;
        const kept = next.assignments[id].filter(tag => tag !== command.id);
        if (kept.length) next.assignments[id] = kept;
        else delete next.assignments[id];
      }
      break;
    }
    case 'move': {
      const index = next.tags.findIndex(tag => tag.id === command.id);
      if (index < 0) throw invalid('标签已不存在，请刷新后重试', 404, 'tag-missing');
      const target = index + (command.direction === 'up' ? -1 : command.direction === 'down' ? 1 : NaN);
      if (!Number.isInteger(target) || target < 0 || target >= next.tags.length) throw invalid('标签已在边界，无法继续移动', 409, 'move-boundary');
      [next.tags[index], next.tags[target]] = [next.tags[target], next.tags[index]];
      break;
    }
    case 'appearance':
      if (!['tint', 'marks'].includes(command.value)) throw invalid('无效显示方式', 400, 'appearance-invalid');
      next.appearance = command.value; break;
    case 'multi':
      if (typeof command.enabled !== 'boolean') throw invalid('enabled 须为布尔值', 400, 'enabled-invalid');
      next.multiEnabled = command.enabled; break;
    case 'default': {
      if (command.enabled !== undefined) {
        if (typeof command.enabled !== 'boolean') throw invalid('enabled 须为布尔值', 400, 'enabled-invalid');
        if (command.enabled && !next.defaultTagId) {
          // 先开开关再选标签时先落到第一个标签，之后可在下拉里改。
          if (!next.tags.length) throw invalid('请先创建标签', 400, 'no-tags');
          next.defaultTagId = next.tags[0].id;
        }
        next.defaultEnabled = command.enabled;
      }
      if (command.tagId !== undefined) {
        if (typeof command.tagId !== 'string') throw invalid('默认标签须为标签 ID', 400, 'tag-id-invalid');
        next.defaultTagId = findTag(next, command.tagId).id;
      }
      break;
    }
    case 'reset':
      // Reset is the same visible state as a fresh install (P0–P5, tint, default P3,
      // multi off), but keeps the monotonic revision so every browser picks it up.
      Object.assign(next, presetState(), { revision: next.revision });
      break;
    default: throw invalid('未知操作', 400, 'unknown-op');
  }
  next.revision++;
  return next;
}

/** SQLite transaction serializes independent Host instances; no read/modify/write JSON race. */
export function openStore(path) {
  mkdirSync(dirname(path), { recursive: true, mode: 0o700 });
  const db = new DatabaseSync(path);
  db.exec('PRAGMA busy_timeout=5000; CREATE TABLE IF NOT EXISTS labels (id INTEGER PRIMARY KEY CHECK(id=1), value TEXT NOT NULL)');
  const existing = db.prepare('SELECT 1 FROM labels WHERE id=1').get();
  db.prepare('INSERT OR IGNORE INTO labels VALUES (1, ?)').run(JSON.stringify(existing ? emptyState() : presetState()));
  const get = db.prepare('SELECT value FROM labels WHERE id=1');
  const put = db.prepare('UPDATE labels SET value=? WHERE id=1');
  function snapshot() {
    const value = JSON.parse(get.get().value);
    if (value.version !== 1 || !Array.isArray(value.tags) || !value.assignments) throw new Error('标签数据库版本不受支持；未覆盖原数据');
    return value;
  }
  {
    const current = snapshot();
    let changed = false;
    if (current.appearance === 'both' || !['tint', 'marks'].includes(current.appearance)) {
      current.appearance = 'tint';
      delete current.appearanceMigrated;
      changed = true;
    }
    if (current.multiEnabled !== true && current.multiEnabled !== false) {
      current.multiEnabled = false;
      changed = true;
    }
    for (const tag of current.tags) if (String(tag.color).toUpperCase() === '#8E8E93') { tag.color = '#6E6E73'; changed = true; }
    const defaultTagId = typeof current.defaultTagId === 'string' && current.tags.some(tag => tag.id === current.defaultTagId)
      ? current.defaultTagId : null;
    const defaultEnabled = current.defaultEnabled === true && defaultTagId !== null;
    if (defaultTagId !== current.defaultTagId || defaultEnabled !== current.defaultEnabled) {
      current.defaultTagId = defaultTagId;
      current.defaultEnabled = defaultEnabled;
      changed = true;
    }
    if (changed) put.run(JSON.stringify(current));
  }
  return {
    snapshot,
    mutate(command) {
      db.exec('BEGIN IMMEDIATE');
      try {
        const state = reduce(snapshot(), command);
        put.run(JSON.stringify(state));
        db.exec('COMMIT');
        return state;
      } catch (error) { db.exec('ROLLBACK'); throw error; }
    },
    close() { db.close(); }
  };
}
