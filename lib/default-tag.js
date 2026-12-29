const own = (object, key) => Object.prototype.hasOwnProperty.call(object, key);

/** 与 DSH 的复用判定一致：还没有开过任何 turn 的会话就是空白草稿。 */
export function isBlankBoundary(boundary) {
  return boundary?.openTurnStartSeq === null && boundary?.lastTurn === 0;
}

/**
 * 只有新建的普通会话才算：分叉（含侧聊与回溯）、子代理和带其他前缀的自动化会话都不算。
 * 恢复已有对话也不算；但界面的「新会话」会复用工作区里旧的空白会话（走 resume），
 * 这类没有开过 turn 的空白会话仍按新会话处理。
 */
export function isNewOrdinarySession(session, source, options = {}) {
  if (source !== 'startup' && !(source === 'resume' && options.blank === true)) return false;
  const id = session?.id, header = session?.header;
  if (typeof id !== 'string' || !id.startsWith('session-') || !header) return false;
  if (header.isSeeded || header.origin !== undefined || header.parentSession !== undefined) return false;
  return true;
}

/** 按存储中的默认标签给新会话补上关联；返回是否实际写入。关闭或标签已不存在时什么都不做。 */
export function autoAssignDefaultTag(store, session, source, options = {}) {
  if (!isNewOrdinarySession(session, source, options)) return false;
  const state = store.snapshot();
  const tagId = state.defaultTagId;
  if (!state.defaultEnabled || !tagId || !state.tags.some(tag => tag.id === tagId)) return false;
  const assigned = own(state.assignments, session.id) ? state.assignments[session.id] : [];
  if (assigned.includes(tagId)) return false;
  // 单标签模式（默认）下只在会话还没有任何标签时补默认标签，避免覆盖用户先打上的标签。
  if (state.multiEnabled !== true && assigned.length > 0) return false;
  store.mutate({ op: 'assign', sessionId: session.id, id: tagId, enabled: true });
  return true;
}
