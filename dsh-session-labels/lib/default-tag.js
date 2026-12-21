const own = (object, key) => Object.prototype.hasOwnProperty.call(object, key);

/** 只有新建的普通会话才算：恢复、分叉（含侧聊与回溯）、子代理和带其他前缀的自动化会话都不算。 */
export function isNewOrdinarySession(session, source) {
  if (source !== 'startup') return false;
  const id = session?.id, header = session?.header;
  if (typeof id !== 'string' || !id.startsWith('session-') || !header) return false;
  if (header.isSeeded || header.origin !== undefined || header.parentSession !== undefined) return false;
  return true;
}

/** 按存储中的默认标签给新会话补上关联；返回是否实际写入。关闭或标签已不存在时什么都不做。 */
export function autoAssignDefaultTag(store, session, source) {
  if (!isNewOrdinarySession(session, source)) return false;
  const state = store.snapshot();
  const tagId = state.defaultTagId;
  if (!state.defaultEnabled || !tagId || !state.tags.some(tag => tag.id === tagId)) return false;
  const assigned = own(state.assignments, session.id) ? state.assignments[session.id] : [];
  if (assigned.includes(tagId)) return false;
  store.mutate({ op: 'assign', sessionId: session.id, id: tagId, enabled: true });
  return true;
}
