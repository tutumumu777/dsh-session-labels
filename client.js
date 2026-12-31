window.__ModuleLoader__.load({
  id: '@tutumumu777/dsh-session-labels',
  factory(require) {
    const React = require('react');
    const { createPortal } = require('react-dom');
    const h = React.createElement;
    const NS = 'dsh-session-labels';
    const COLORS = ['#FF3B30', '#FF9500', '#C8960A', '#34C759', '#32ADE6', '#007AFF', '#AF52DE', '#FF2D55', '#A2845E', '#6E6E73'];
    const COLOR_KEYS = ['red', 'orange', 'yellow', 'green', 'cyan', 'blue', 'purple', 'pink', 'brown', 'gray'];
    const MESSAGES = {
      zh: {
        'section.label': '会话标签',
        'submenu.label': '标签',
        'submenu.create': '新建标签…',
        'submenu.clear': '清除此会话标签',
        'notify.error': '会话标签：{message}',
        'notify.noOpenSession': '当前版本不能从设置跳转到会话',
        'notify.openSessionFailed': '无法打开会话：{error}',
        'color.red': '红色', 'color.orange': '橙色', 'color.yellow': '黄色', 'color.green': '绿色', 'color.cyan': '青色',
        'color.blue': '蓝色', 'color.purple': '紫色', 'color.pink': '粉色', 'color.brown': '棕色', 'color.gray': '灰色',
        'palette.aria': '标签颜色',
        'editor.name': '标签名称',
        'editor.placeholder': '例如：论文、待整理、重要',
        'editor.customColor': '自定颜色',
        'editor.currentCustomColor': '当前自定颜色',
        'editor.preview': '标签预览',
        'editor.cancel': '取消',
        'editor.saving': '保存中…',
        'editor.createAndTag': '创建并打标',
        'editor.save': '保存',
        'filter.label': '按标签筛选',
        'filter.unsupported': '当前侧栏版本无法安全筛选；未隐藏任何会话。',
        'filter.all': '全部标签',
        'filter.untagged': '未打标签',
        'filter.match': '多标签匹配',
        'filter.any': '任意一个',
        'filter.allMatch': '同时包含',
        'filter.empty': '尚无标签。右键会话，在标签中新建。',
        'settings.lead1': '用标签整理会话。右键会话 → 标签即可打标；可在下方选择是否允许同一会话使用多个标签。',
        'settings.lead2': '删除标签只移除标签及其关联，不删除会话。数据保存在本机 Host，卸载后保留；不会发送到第三方。',
        'settings.retry': '重试',
        'settings.appearance': '会话显示方式',
        'settings.tint': '字体色彩',
        'settings.marks': '标签符号',
        'settings.marksHint': '只显示标签符号，不改变标题颜色。',
        'settings.tintHint': '标题使用第一个标签的颜色。还有其他标签时，用标签符号显示。',
        'settings.multi': '允许多选标签',
        'settings.multiAria': '允许同一会话使用多个标签',
        'settings.on': '已开启',
        'settings.off': '已关闭',
        'settings.multiOnHint': '开启后，一个会话可以同时选中多个标签。',
        'settings.multiOffHint': '关闭后，给会话选择新标签时会自动取消旧标签。',
        'settings.default': '新会话默认标签',
        'settings.defaultAria': '新建会话时自动打上默认标签',
        'settings.defaultPlaceholder': '请选择标签',
        'settings.defaultNoTags': '请先创建标签',
        'settings.defaultHintOn': '开启后，新建的普通会话会自动关联这个标签；已有对话不会被补打，打开旧对话、分叉和子代理不受影响。界面「新会话」复用旧的空白草稿时会补打。',
        'settings.defaultHintOff': '开启后，新建的普通会话会自动关联所选标签（未选择时使用第一个标签）；已有会话不会被补打，恢复、分叉和子代理不受影响。',
        'settings.loading': '读取中…',
        'settings.empty': '还没有标签，先创建一个吧。',
        'settings.count': '{n} 个会话关联',
        'settings.countWithDetail': '{n} 个会话关联（{detail}）',
        'settings.deletedCount': '{n} 个已删除',
        'settings.archivedCount': '{n} 个已归档',
        'settings.listSeparator': '，',
        'settings.prune': '清理关联',
        'settings.pruneTitle': '清理这个标签在已删除和已归档会话上的关联；会话本身不会被删除',
        'settings.pruneAria': '清理{name}在已删除和已归档会话上的关联',
        'settings.edit': '编辑',
        'settings.delete': '删除',
        'settings.moveUpAria': '上移{name}',
        'settings.moveDownAria': '下移{name}',
        'settings.openSession': '打开会话',
        'settings.deleted': '已删除',
        'settings.archived': '已归档',
        'settings.unlink': '取消关联',
        'settings.unlinkAria': '取消关联',
        'settings.create': '新建标签',
        'settings.reset': '重置',
        'settings.resetAction': '恢复初始配置',
        'settings.resetHint': '清除本插件的标签、会话关联和所有设置，恢复到刚安装时的状态。会话本身不会被删除。',
        'settings.deletedSessionTitle': '已删除的会话',
        'settings.untitledSessionTitle': '未命名会话',
        'marks.aria': '标签：{labels}',
        'modal.create': '新建标签',
        'modal.edit': '编辑标签',
        'modal.remove': '删除标签',
        'modal.close': '关闭标签对话框',
        'modal.removeMessage': '删除「{name}」及其所有会话关联？会话本身不会删除。',
        'modal.removeConfirm': '确认删除标签',
        'reset.title': '恢复初始默认配置',
        'reset.titleFinal': '再次确认恢复初始配置',
        'reset.body': '将清除本插件的全部标签、会话关联和所有设置（包括显示方式、允许多选标签、新会话默认标签），然后恢复为初始状态：预置 P0–P5、字体色彩、新会话默认打 P3、单标签模式。会话本身不会被删除，此操作无法撤销。',
        'reset.finalBody': '再次确认：当前所有标签和会话关联都会被删除，且无法恢复。确定要恢复初始默认配置吗？',
        'reset.cancel': '取消',
        'reset.continue': '继续',
        'reset.confirm': '确认重置',
        'error.invalidText': '输入内容无效，请检查长度和字符。',
        'error.sessionIdInvalid': '无效的会话 ID。',
        'error.colorInvalid': '颜色格式无效，应为 #RRGGBB。',
        'error.tagDuplicate': '已有同名标签。',
        'error.tagMissing': '标签已不存在，请刷新后重试。',
        'error.requestInvalid': '请求内容无效。',
        'error.tagLimit': '最多创建 256 个标签。',
        'error.tagConflict': '标签已在其他窗口修改，请刷新后再保存。',
        'error.enabledInvalid': '开关状态无效。',
        'error.sessionListInvalid': '会话列表格式无效。',
        'error.moveBoundary': '标签已在边界，无法继续移动。',
        'error.appearanceInvalid': '显示方式无效。',
        'error.noTags': '请先创建标签。',
        'error.tagIdInvalid': '标签 ID 无效。',
        'error.unknownOp': '未知操作。',
        'error.ownerOnly': '仅限已认证的 owner。',
        'error.authUnavailable': '认证服务不可用。',
        'error.jsonOnly': '只接受 JSON 请求。',
        'error.bodyTooLarge': '请求内容过大。',
        'error.jsonInvalid': '请求内容不是有效的 JSON。',
        'error.tagIdMissing': '缺少标签 ID。',
        'error.methodNotAllowed': '不支持此请求方法。',
        'error.storageFailed': '标签存储读写失败，原数据未被覆盖。请检查磁盘与 Host 日志。',
      },
      en: {
        'section.label': 'Session labels',
        'submenu.label': 'Labels',
        'submenu.create': 'New tag…',
        'submenu.clear': 'Clear session tags',
        'notify.error': 'Session labels: {message}',
        'notify.noOpenSession': 'This version cannot jump to a session from settings',
        'notify.openSessionFailed': 'Could not open the session: {error}',
        'color.red': 'Red', 'color.orange': 'Orange', 'color.yellow': 'Yellow', 'color.green': 'Green', 'color.cyan': 'Cyan',
        'color.blue': 'Blue', 'color.purple': 'Purple', 'color.pink': 'Pink', 'color.brown': 'Brown', 'color.gray': 'Gray',
        'palette.aria': 'Tag color',
        'editor.name': 'Tag name',
        'editor.placeholder': 'For example: Paper, To sort, Important',
        'editor.customColor': 'Custom color',
        'editor.currentCustomColor': 'Current custom color',
        'editor.preview': 'Tag preview',
        'editor.cancel': 'Cancel',
        'editor.saving': 'Saving…',
        'editor.createAndTag': 'Create and tag',
        'editor.save': 'Save',
        'filter.label': 'Filter by tag',
        'filter.unsupported': 'This sidebar version cannot filter safely; no sessions were hidden.',
        'filter.all': 'All tags',
        'filter.untagged': 'Untagged',
        'filter.match': 'Match tags',
        'filter.any': 'Any',
        'filter.allMatch': 'All',
        'filter.empty': 'No tags yet. Right-click a session and create one under Labels.',
        'settings.lead1': 'Organize sessions with tags. Right-click a session and choose Labels to tag it; decide below whether a session may carry multiple tags.',
        'settings.lead2': 'Deleting a tag removes the tag and its links, not the session. Data stays on this Host after uninstall; nothing is sent to third parties.',
        'settings.retry': 'Retry',
        'settings.appearance': 'Session appearance',
        'settings.tint': 'Title color',
        'settings.marks': 'Tag symbols',
        'settings.marksHint': 'Shows tag symbols only and leaves title colors unchanged.',
        'settings.tintHint': 'Titles use the first tag’s color; any other tags appear as symbols.',
        'settings.multi': 'Allow multiple tags',
        'settings.multiAria': 'Allow multiple tags on one session',
        'settings.on': 'On',
        'settings.off': 'Off',
        'settings.multiOnHint': 'When on, a session can carry several tags at once.',
        'settings.multiOffHint': 'When off, choosing a new tag replaces the old one.',
        'settings.default': 'Default tag for new sessions',
        'settings.defaultAria': 'Tag new sessions with the default tag',
        'settings.defaultPlaceholder': 'Choose a tag',
        'settings.defaultNoTags': 'Create a tag first',
        'settings.defaultHintOn': 'When on, new ordinary sessions get this tag automatically. Existing conversations are not backfilled; resuming a session, forks and subagents are unaffected. A reused blank draft opened from New Session is tagged too.',
        'settings.defaultHintOff': 'When on, new ordinary sessions get the selected tag (the first tag if none is selected). Existing sessions are not backfilled; resuming, forks and subagents are unaffected.',
        'settings.loading': 'Loading…',
        'settings.empty': 'No tags yet. Create one to get started.',
        'settings.count': '{n} linked',
        'settings.countWithDetail': '{n} linked ({detail})',
        'settings.deletedCount': '{n} deleted',
        'settings.archivedCount': '{n} archived',
        'settings.listSeparator': ', ',
        'settings.prune': 'Clean up',
        'settings.pruneTitle': 'Remove this tag from deleted and archived sessions; the sessions themselves are not deleted.',
        'settings.pruneAria': 'Remove {name} from deleted and archived sessions',
        'settings.edit': 'Edit',
        'settings.delete': 'Delete',
        'settings.moveUpAria': 'Move {name} up',
        'settings.moveDownAria': 'Move {name} down',
        'settings.openSession': 'Open session',
        'settings.deleted': 'Deleted',
        'settings.archived': 'Archived',
        'settings.unlink': 'Unlink',
        'settings.unlinkAria': 'Unlink',
        'settings.create': 'New tag',
        'settings.reset': 'Reset',
        'settings.resetAction': 'Restore defaults',
        'settings.resetHint': 'Clears this plugin’s tags, session links and all settings back to a fresh install. Sessions themselves are not deleted.',
        'settings.deletedSessionTitle': 'Deleted session',
        'settings.untitledSessionTitle': 'Untitled session',
        'marks.aria': 'Tags: {labels}',
        'modal.create': 'New tag',
        'modal.edit': 'Edit tag',
        'modal.remove': 'Delete tag',
        'modal.close': 'Close tag dialog',
        'modal.removeMessage': 'Delete “{name}” and all of its session links? Sessions themselves are not deleted.',
        'modal.removeConfirm': 'Delete tag',
        'reset.title': 'Restore initial defaults',
        'reset.titleFinal': 'Confirm restoring initial defaults',
        'reset.body': 'This clears all tags, session links and every setting of this plugin (appearance, Allow multiple tags, Default tag for new sessions) and restores the initial state: presets P0–P5, title colors, new sessions tagged P3 by default, single-tag mode. Sessions are not deleted. This cannot be undone.',
        'reset.finalBody': 'Final confirmation: every current tag and session link will be removed and cannot be recovered. Restore the initial defaults?',
        'reset.cancel': 'Cancel',
        'reset.continue': 'Continue',
        'reset.confirm': 'Restore defaults',
        'error.invalidText': 'Invalid input. Check its length and characters.',
        'error.sessionIdInvalid': 'Invalid session ID.',
        'error.colorInvalid': 'Invalid color; expected #RRGGBB.',
        'error.tagDuplicate': 'A tag with this name already exists.',
        'error.tagMissing': 'This tag no longer exists. Refresh and try again.',
        'error.requestInvalid': 'Invalid request.',
        'error.tagLimit': 'At most 256 tags can be created.',
        'error.tagConflict': 'The tag was changed in another window. Refresh and save again.',
        'error.enabledInvalid': 'Invalid switch value.',
        'error.sessionListInvalid': 'Invalid session list.',
        'error.moveBoundary': 'The tag is already at the boundary.',
        'error.appearanceInvalid': 'Invalid appearance option.',
        'error.noTags': 'Create a tag first.',
        'error.tagIdInvalid': 'Invalid tag ID.',
        'error.unknownOp': 'Unknown operation.',
        'error.ownerOnly': 'Only the authenticated owner is allowed.',
        'error.authUnavailable': 'Authentication service unavailable.',
        'error.jsonOnly': 'Only JSON requests are accepted.',
        'error.bodyTooLarge': 'Request body too large.',
        'error.jsonInvalid': 'Request body is not valid JSON.',
        'error.tagIdMissing': 'Missing tag ID.',
        'error.methodNotAllowed': 'Method not allowed.',
        'error.storageFailed': 'The label store failed to read or write; existing data was not overwritten. Check the disk and Host logs.',
      },
    };
    const tone = color => String(color).toUpperCase() === '#8E8E93' ? '#6E6E73' : color;
    const interpolate = (template, params) => params
      ? String(template).replace(/\{(\w+)\}/g, (match, name) => name in params ? String(params[name]) : match)
      : String(template);
    const errorKey = code => 'error.' + String(code).replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
    const EMPTY = { revision: -1, tags: [], assignments: {}, appearance: 'tint', multiEnabled: false, defaultEnabled: false, defaultTagId: null };
    const own = (value, key) => Object.prototype.hasOwnProperty.call(value, key);
    const idsFor = (state, id) => own(state.assignments, id) ? state.assignments[id] : [];
    function matches(state, id, filter) {
      const ids = idsFor(state, id);
      if (filter.untagged) return !ids.length;
      if (!filter.ids.length) return true;
      return filter.mode === 'all' ? filter.ids.every(tag => ids.includes(tag)) : filter.ids.some(tag => ids.includes(tag));
    }
    function filterSnapshot(snapshot, state, filter) {
      if (!filter.untagged && !filter.ids.length) return snapshot;
      if (!Array.isArray(snapshot?.ids) || !snapshot.byId) return snapshot;
      const ids = snapshot.ids.filter(id => snapshot.byId[id]?.blank || matches(state, id, filter));
      return { ...snapshot, ids, byId: Object.fromEntries(ids.map(id => [id, snapshot.byId[id]])) };
    }
    const filterActive = f => f.untagged || f.ids.length > 0;
    // 几何工具：从触发元素斜着移向弹出面板时，连接两者的三角形也算安全区，
    // 避免手稍微斜一点就被判定成“离开菜单”。
    const rectBounds = rect => {
      if (!rect) return null;
      const left = Number(rect.left), right = Number(rect.right), top = Number(rect.top), bottom = Number(rect.bottom);
      return [left, right, top, bottom].every(Number.isFinite) ? { left, right, top, bottom } : null;
    };
    const elementRect = element => {
      try { return rectBounds(element?.getBoundingClientRect?.()); } catch { return null; }
    };
    const pointerPoint = event => Number.isFinite(event?.clientX) && Number.isFinite(event?.clientY)
      ? { x: event.clientX, y: event.clientY } : null;
    const pointInRect = (point, rect, pad = 0) => !!point && !!rect
      && point.x >= rect.left - pad && point.x <= rect.right + pad
      && point.y >= rect.top - pad && point.y <= rect.bottom + pad;
    const triangleSign = (point, a, b) => (point.x - b.x) * (a.y - b.y) - (a.x - b.x) * (point.y - b.y);
    const pointInTriangle = (point, a, b, c) => {
      const d1 = triangleSign(point, a, b), d2 = triangleSign(point, b, c), d3 = triangleSign(point, c, a);
      const negative = d1 < 0 || d2 < 0 || d3 < 0, positive = d1 > 0 || d2 > 0 || d3 > 0;
      return !(negative && positive);
    };
    const segmentDistance = (point, a, b) => {
      const dx = b.x - a.x, dy = b.y - a.y, length = dx * dx + dy * dy;
      const t = length === 0 ? 0 : Math.max(0, Math.min(1, ((point.x - a.x) * dx + (point.y - a.y) * dy) / length));
      return Math.hypot(point.x - (a.x + t * dx), point.y - (a.y + t * dy));
    };
    const pointNearTriangle = (point, a, b, c, pad) => pointInTriangle(point, a, b, c)
      || Math.min(segmentDistance(point, a, b), segmentDistance(point, b, c), segmentDistance(point, c, a)) <= pad;
    // `from` is the trigger geometry and `to` the panel geometry. The pointer may
    // travel through the triangle connecting its last trigger point to the panel's
    // near edge, keeping a slightly diagonal path inside the safe corridor.
    function pointerInCorridor(point, fromRect, toRect, origin, pad = 8) {
      const from = rectBounds(fromRect), to = rectBounds(toRect);
      if (!point || !from || !to) return false;
      if (pointInRect(point, from, pad) || pointInRect(point, to, pad)) return true;
      const apex = origin || { x: (from.left + from.right) / 2, y: (from.top + from.bottom) / 2 };
      let a, b;
      if (to.top >= from.bottom - 1) { a = { x: to.left, y: to.top }; b = { x: to.right, y: to.top }; }
      else if (to.bottom <= from.top + 1) { a = { x: to.left, y: to.bottom }; b = { x: to.right, y: to.bottom }; }
      else if (to.left >= from.right - 1) { a = { x: to.left, y: to.top }; b = { x: to.left, y: to.bottom }; }
      else if (to.right <= from.left + 1) { a = { x: to.right, y: to.top }; b = { x: to.right, y: to.bottom }; }
      else return pointInRect(point, {
        left: Math.min(from.left, to.left), right: Math.max(from.right, to.right),
        top: Math.min(from.top, to.top), bottom: Math.max(from.bottom, to.bottom),
      }, pad);
      return pointNearTriangle(point, apex, a, b, pad);
    }
    // 自定义标签面板（左键图标入口）复用原生菜单卡片。鼠标在卡片外移动（或离开
    // 窗口）就延时关闭；触发按钮与卡片之间的安全通道、卡片上的指针操作都会取消
    // 这次关闭，触屏/笔的移动不参与判定。
    function autoDismissOnMouseLeave(surface, dismiss, options = {}) {
      const delay = options.delay ?? 300;
      const timers = options.timers ?? { set: (fn, ms) => setTimeout(fn, ms), clear: id => clearTimeout(id) };
      const doc = options.document ?? (typeof document !== 'undefined' ? document : null);
      const anchor = options.anchor ?? null;
      const pad = options.pad ?? 8;
      let timer = null, origin = null, anchorRect = elementRect(anchor);
      const cancel = () => { if (timer !== null) { timers.clear(timer); timer = null; } };
      const schedule = () => {
        if (timer !== null) return;
        timer = timers.set(() => { timer = null; try { dismiss?.(); } catch { /* 菜单可能已自行关闭 */ } }, delay);
      };
      const anchorConnected = () => anchor?.isConnected !== false;
      const readAnchorRect = () => {
        if (anchor && anchorConnected()) {
          const next = elementRect(anchor);
          if (next) anchorRect = next;
        }
        return anchorRect;
      };
      const insideSurface = event => surface.contains?.(event?.target) === true;
      const insideAnchor = event => anchorConnected() && anchor?.contains?.(event?.target) === true;
      const safe = event => {
        if (insideSurface(event) || insideAnchor(event)) return true;
        const point = pointerPoint(event);
        if (!point) return false;
        const surfaceRect = elementRect(surface);
        if (pointInRect(point, surfaceRect, 2)) return true;
        const trigger = readAnchorRect();
        if (pointInRect(point, trigger, 2)) return true;
        return pointerInCorridor(point, trigger, surfaceRect, origin, pad);
      };
      const move = event => {
        if (event?.pointerType && event.pointerType !== 'mouse') return;
        if (insideAnchor(event)) { const point = pointerPoint(event); if (point) origin = point; cancel(); return; }
        if (insideSurface(event)) { cancel(); return; }
        if (safe(event)) { cancel(); return; }
        schedule();
      };
      const enter = () => cancel();
      const down = event => { if (insideSurface(event)) cancel(); };
      const leave = event => {
        if (event?.pointerType && event.pointerType !== 'mouse') return;
        if (event?.relatedTarget && (surface.contains?.(event.relatedTarget)
          || (anchorConnected() && anchor?.contains?.(event.relatedTarget)))) { cancel(); return; }
        schedule();
      };
      // 卡片自身的 pointerleave 在指针离开时立即计时，即使之后不再有任何移动事件，
      // 也不会出现面板留在原地的情况。
      surface.addEventListener('pointerleave', leave);
      surface.addEventListener('pointerenter', enter);
      surface.addEventListener('pointerdown', down);
      // 捕获阶段监听，避免其他区域的 pointermove 处理器拦截事件后关闭失效。
      doc?.addEventListener?.('pointermove', move, true);
      doc?.documentElement?.addEventListener?.('pointerleave', leave, true);
      return () => {
        cancel();
        surface.removeEventListener('pointerleave', leave);
        surface.removeEventListener('pointerenter', enter);
        surface.removeEventListener('pointerdown', down);
        doc?.removeEventListener?.('pointermove', move, true);
        doc?.documentElement?.removeEventListener?.('pointerleave', leave, true);
      };
    }
    // 会话菜单里的「标签」是原生 children 子菜单：原样沿用原生悬停展开、右侧定位、
    // 移出收起与键盘操作。原生 child action 被选中时会关闭整个菜单，所以这里在
    // 捕获阶段拦下标签子菜单行的点击，只执行对应的打标操作，不触发生效即关闭的原生路径。
    // Both dictionary labels are accepted when matching our own native rows, so an
    // open menu still works if the UI language switches while it is displayed.
    const TAG_SUBMENU_LABELS = ['标签', 'Labels'];
    const DEFAULT_WORDS = { deleted: '已删除的会话', untitled: '未命名会话', create: '新建标签…', clear: '清除此会话标签' };
    const rowText = node => (node?.getAttribute?.('aria-label') || node?.textContent || '').trim();
    // 判断一次点击是否落在会话菜单「标签」展开的二级菜单行上，并记录它在该
    // 子菜单内的序号。
    function tagSubmenuClick(doc, event) {
      const button = event?.target?.closest?.('button[role="menuitem"]');
      if (!button || button.hasAttribute?.('data-menu-back')) return null;
      const panel = button.closest?.('[role="menu"]');
      if (!panel || panel.hasAttribute?.('data-context-menu')) return null;
      const rows = [...(doc?.querySelectorAll?.('[data-context-menu] button[role="menuitem"][aria-haspopup="menu"][aria-expanded="true"]') ?? [])];
      const parent = rows.find(row => TAG_SUBMENU_LABELS.includes(rowText(row)));
      const card = parent?.closest?.('[data-context-menu]');
      if (!card || card === panel || card.contains?.(parent) !== true) return null;
      const children = [...(panel.querySelectorAll?.('button[role="menuitem"]:not([data-menu-back])') ?? [])];
      const index = children.indexOf(button);
      if (index < 0) return null;
      return { index, label: rowText(button), labels: children.map(rowText), button, panel, card };
    }
    // 子菜单的行顺序就是我们给出的顺序：各标签 → 新建 → （已打标时）清除。
    // 按位置归属并核对当前行文本，避免标签名与固定行重名时认错，也不接管别人
    // 提供的同名「标签」子菜单。
    // 接管标签行（切换后保持展开）和子菜单里的「清除此会话标签」（清空后保持展开）；
    // 「新建标签…」仍走原生动作，关闭菜单并打开新建对话框。
    function tagSubmenuIntent(hit, state, sessionId, words = DEFAULT_WORDS) {
      const tags = state?.tags ?? [];
      const index = hit?.index;
      if (!Number.isInteger(index) || index < 0) return null;
      const assigned = idsFor(state, sessionId);
      // 菜单里的每一行都带着自己当时的勾选标记；行数、顺序、勾选状态必须和
      // 当前数据渲染的标签子菜单完全一致，否则不接管，交给原生菜单处理。
      const labels = [
        ...tags.map(tag => `${assigned.includes(tag.id) ? '✓  ' : ''}${tag.name}`),
        words.create ?? DEFAULT_WORDS.create,
        ...(assigned.length ? [words.clear ?? DEFAULT_WORDS.clear] : []),
      ];
      if (!Array.isArray(hit?.labels) || hit.labels.length !== labels.length
        || hit.labels.some((label, at) => label !== labels[at])) return null;
      if (index >= tags.length) {
        return assigned.length && index === tags.length + 1 ? { kind: 'clear' } : null;
      }
      const tag = tags[index];
      return { kind: 'tag', id: tag.id, name: tag.name };
    }
    // 在捕获阶段截获点击，避免官方数据动作“先关闭再执行”。次要项由调用方决定是否接管。
    function guardTagSubmenuClicks(doc, resolve) {
      const click = event => {
        const hit = tagSubmenuClick(doc, event);
        if (!hit) return;
        const action = resolve(hit);
        if (!action) return;
        event.preventDefault?.();
        event.stopPropagation?.();
        action.run?.();
      };
      doc?.addEventListener?.('click', click, true);
      return () => doc?.removeEventListener?.('click', click, true);
    }
    // 原生子菜单在指针滑过同级其他菜单行时会立即收起，并且只给 200ms 的移出宽限。
    // 标签子菜单经常位于「清除此会话标签」行上方，斜向移向右侧子菜单会经过该行而被
    // 原生逻辑误判为离开。这里只在标签子菜单展开期间接管：按触发行的指针最后位置
    // 与子菜单近侧边形成的通道判定是否仍在移向子菜单，真正离开通道后延 300ms 收起。
    function tagSubmenuState(doc) {
      const row = doc?.querySelector?.('[data-context-menu] button[role="menuitem"][aria-haspopup="menu"][aria-expanded="true"]');
      if (!row || !TAG_SUBMENU_LABELS.includes(rowText(row))) return null;
      const card = row.closest?.('[data-context-menu]');
      if (!card || card.contains?.(row) !== true) return null;
      const panels = [...(doc?.querySelectorAll?.('[role="menu"][data-submenu-layout]') ?? [])];
      const panel = panels.find(item => item !== card && item.getAttribute?.('data-submenu-layout') === 'side');
      if (!panel || panel === card) return null;
      return { row, card, panel };
    }
    function guardTagSubmenuHover(doc, options = {}) {
      const delay = options.delay ?? 300;
      const pad = options.pad ?? 8;
      const timers = options.timers ?? { set: (fn, ms) => setTimeout(fn, ms), clear: id => clearTimeout(id) };
      let state = null, timer = null, engaged = false, origin = null, forcing = false;
      const cancel = () => { if (timer !== null) { timers.clear(timer); timer = null; } };
      const reset = () => { cancel(); state = null; engaged = false; origin = null; };
      const valid = () => {
        if (!state) return false;
        if (state.row.isConnected === false || state.card.isConnected === false || state.panel.isConnected === false) return false;
        if (state.row.getAttribute?.('aria-expanded') !== 'true') return false;
        return state.panel.getAttribute?.('data-submenu-layout') === 'side';
      };
      const inside = (element, target) => element?.contains?.(target) === true;
      const note = event => {
        if (!state) return;
        const target = event?.target, point = pointerPoint(event);
        if (inside(state.row, target) || pointInRect(point, elementRect(state.row), 2)) {
          engaged = true;
          if (point) origin = point;
        } else if (inside(state.panel, target) || pointInRect(point, elementRect(state.panel), 2)) {
          engaged = true;
        }
      };
      const refresh = event => {
        if (state && !valid()) reset();
        const found = tagSubmenuState(doc);
        if (!found) { reset(); return null; }
        const changed = !state || state.row !== found.row || state.card !== found.card || state.panel !== found.panel;
        if (changed) { cancel(); state = found; engaged = false; origin = null; }
        if (!valid()) { reset(); return null; }
        if (event) note(event);
        return state;
      };
      const tagsRow = target => {
        const row = target?.closest?.('button[role="menuitem"][aria-haspopup="menu"]');
        return row && row.closest?.('[data-context-menu]') && TAG_SUBMENU_LABELS.includes(rowText(row)) ? row : null;
      };
      const related = target => target?.closest?.('[data-context-menu], [role="menu"], button[role="menuitem"][aria-haspopup="menu"]');
      const collapse = found => {
        if (!found) return;
        const rows = [...(found.card.querySelectorAll?.('button[role="menuitem"]') ?? [])];
        // 原生 collapseFrom 会把任意非子菜单行上的 pointerover 当作离开标签父行；
        // 主动派发一次给同级行，复用原生收起逻辑（同时正确处理焦点归还）。
        const other = rows.find(row => row !== found.row
          && !row.hasAttribute?.('aria-haspopup') && !row.hasAttribute?.('data-menu-back'));
        if (!other) return;
        forcing = true;
        try {
          const view = doc?.defaultView;
          const Ctor = view?.PointerEvent ?? (typeof PointerEvent !== 'undefined' ? PointerEvent : null);
          const init = { bubbles: true, cancelable: true, pointerType: 'mouse', relatedTarget: found.panel };
          const event = Ctor ? new Ctor('pointerover', init)
            : Object.assign(new Event('pointerover', { bubbles: true, cancelable: true }), { pointerType: 'mouse', relatedTarget: found.panel });
          other.dispatchEvent?.(event);
        } catch { /* 原生菜单可能已关闭 */ }
        finally { forcing = false; }
      };
      const arm = () => {
        if (!state || !engaged || timer !== null) return;
        timer = timers.set(() => {
          timer = null;
          if (!state || !valid()) { reset(); return; }
          const found = state;
          collapse(found);
          reset();
        }, delay);
      };
      const over = event => {
        if (forcing) return;
        if (event?.pointerType && event.pointerType !== 'mouse') return;
        const target = event?.target;
        if (state && !valid()) reset();
        if (!state) { if (related(target)) refresh(event); if (!state) return; }
        else if (related(target)) refresh(event);
        if (!state) return;
        if (inside(state.row, target) || inside(state.panel, target)) { note(event); cancel(); return; }
        if (engaged && inside(state.card, target)) event.stopPropagation?.();
      };
      const out = event => {
        if (forcing) return;
        if (event?.pointerType && event.pointerType !== 'mouse') return;
        const target = event?.target;
        if (state && !valid()) reset();
        if (!state) { if (tagsRow(target) || related(target)) refresh(event); if (!state) return; }
        else if (tagsRow(target) || related(target)) refresh(event);
        if (!state) return;
        if (inside(state.row, target) || inside(state.panel, target)) {
          note(event);
          event.stopPropagation?.();
        }
      };
      const move = event => {
        if (event?.pointerType && event.pointerType !== 'mouse') return;
        if (state && !valid()) reset();
        const target = event?.target, point = pointerPoint(event);
        if (!state) {
          if (!related(target)) return;
          refresh(event);
          if (!state) return;
        }
        if (inside(state.row, target) || pointInRect(point, elementRect(state.row), pad)) {
          engaged = true; if (point) origin = point; cancel(); return;
        }
        if (inside(state.panel, target) || pointInRect(point, elementRect(state.panel), pad)) {
          engaged = true; cancel(); return;
        }
        if (!engaged) return;
        if (pointerInCorridor(point, elementRect(state.row), elementRect(state.panel), origin, pad)) { cancel(); return; }
        arm();
      };
      const leaveWindow = event => {
        if (event?.pointerType && event.pointerType !== 'mouse') return;
        if (!state || !valid()) { reset(); return; }
        if (engaged) arm();
      };
      doc?.addEventListener?.('pointerover', over, true);
      doc?.addEventListener?.('pointerout', out, true);
      doc?.addEventListener?.('pointermove', move, true);
      doc?.documentElement?.addEventListener?.('pointerleave', leaveWindow, true);
      return () => {
        reset();
        doc?.removeEventListener?.('pointerover', over, true);
        doc?.removeEventListener?.('pointerout', out, true);
        doc?.removeEventListener?.('pointermove', move, true);
        doc?.documentElement?.removeEventListener?.('pointerleave', leaveWindow, true);
      };
    }
    // 原生菜单把 Tab 当作“选定当前行”；标签面板是多选控件，Tab 只移动焦点。
    // 在捕获阶段处理，避免焦点跳到页面背后或误触禁用项，并在面板内循环。
    function handleTagMenuTab(event, root, document) {
      if (event?.key !== 'Tab') return false;
      const items = [...(root?.querySelectorAll?.('button:not(:disabled):not([aria-disabled="true"])') ?? [])];
      if (!items.length) return false;
      event.preventDefault?.();
      event.stopPropagation?.();
      const index = items.indexOf(document?.activeElement);
      const backwards = event.shiftKey === true;
      const next = index < 0 ? (backwards ? items.length - 1 : 0)
        : (index + (backwards ? -1 : 1) + items.length) % items.length;
      items[next]?.focus?.();
      return true;
    }
    function protectOrder(actions, f) {
      return !filterActive(f) ? actions : { ...actions, syncSessionOrders() {}, setSessionOrder() {} };
    }
    function sessionRows(assignments, tagId, sessions, archivedIds, words = DEFAULT_WORDS) {
      const archived = new Set(archivedIds);
      return Object.keys(assignments).filter(id => assignments[id].includes(tagId)).map(id => {
        const session = sessions.find(item => item.sessionId === id);
        const gone = !session || session.exists === false;
        return {
          id,
          title: session?.title || (gone ? (words.deleted ?? DEFAULT_WORDS.deleted) : (words.untitled ?? DEFAULT_WORDS.untitled)),
          updatedAt: session?.updatedAt || 0,
          workspace: session?.workspace || '',
          state: gone ? 'deleted' : archived.has(id) ? 'archived' : 'active',
        };
      }).sort((a, b) => Number(a.state !== 'active') - Number(b.state !== 'active') || b.updatedAt - a.updatedAt || a.title.localeCompare(b.title, 'zh'));
    }
    function filterSearch(result, state, f) {
      return !filterActive(f) ? result : { ...result, items: result.items.filter(item => matches(state, item.sessionId, f)) };
    }
    function TagIcon({ size = 16, color = 'currentColor', filled = false }) {
      return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: filled ? color : 'none', stroke: color,
        strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true },
      h('path', { d: 'M3 3h8l10 10-8 8L3 11Z' }),
      h('circle', { cx: 7.5, cy: 7.5, r: 1.2, fill: filled ? 'var(--dsw-specific-menu,#fff)' : color, stroke: 'none' }));
    }
    // 与 TagIcon 同一形状，叠一条横删除线；交叉处用遮罩留出缺口，任何底色下都看得清。
    function TagOffIcon({ size = 16, color = 'currentColor' }) {
      const maskId = `yxsl-off-${React.useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
      return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: color,
        strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true },
      h('defs', {}, h('mask', { id: maskId, maskUnits: 'userSpaceOnUse', x: 0, y: 0, width: 24, height: 24 },
        h('rect', { width: 24, height: 24, fill: '#fff' }),
        h('path', { d: 'M1.5 12H22.5', fill: 'none', stroke: '#000', strokeWidth: 5, strokeLinecap: 'round' }))),
      h('g', { mask: `url(#${maskId})` },
        h('path', { d: 'M3 3h8l10 10-8 8L3 11Z' }),
        h('circle', { cx: 7.5, cy: 7.5, r: 1.2, fill: color, stroke: 'none' })),
      h('path', { d: 'M1.5 12H22.5' }));
    }
    function PlusIcon({ size = 16, color = 'currentColor' }) {
      return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: color,
        strokeWidth: 1.7, strokeLinecap: 'round', 'aria-hidden': true },
      h('path', { d: 'M12 5v14M5 12h14' }));
    }
    function source(initial) {
      let value = initial;
      const listeners = new Set();
      return { getSnapshot: () => value, subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); },
        set(next) { value = next; for (const fn of listeners) fn(); } };
    }
    const css = `
.yxsl{font:inherit;color:var(--dsw-alias-label-primary,inherit);box-sizing:border-box}.yxsl *{box-sizing:border-box}
.yxsl button,.yxsl input,.yxsl select{font:inherit;color:inherit}.yxsl button{cursor:pointer}.yxsl button:disabled{cursor:default;opacity:.5}
.yxsl button:focus-visible,.yxsl input:focus-visible,.yxsl select:focus-visible{outline:2px solid #0A84FF;outline-offset:2px}
.yxsl-row{display:flex;align-items:center;gap:10px;min-width:0}.yxsl-stack{display:flex;flex-direction:column;gap:14px}.yxsl-grow{flex:1;min-width:0}
.yxsl-muted{margin:0;font-size:12px;color:var(--dsw-alias-label-tertiary,#888);line-height:1.5}.yxsl-btn{appearance:none;border:0.5px solid var(--dsw-alias-border-l4,#8884);background:var(--dsw-alias-bg-layer-3,transparent);border-radius:var(--dsw-radius-md,8px);padding:5px 12px;font:inherit;font-size:13px;line-height:1.5}.yxsl button.yxsl-create{height:auto;padding:3px 7px;border:0;background:transparent;color:var(--dsw-alias-label-primary,inherit);font-size:13px;line-height:1.5;border-radius:5px;box-shadow:inset 0 0 0 .5px var(--dsw-alias-border-l3,#8885);display:inline-flex;align-items:center;gap:5px}@media (hover:hover){.yxsl button.yxsl-create:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover,#8882)}}.yxsl-open{border:0;background:none;padding:0;font:inherit;font-weight:500;text-align:left;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.yxsl-open:hover{text-decoration:underline}
.yxsl-input{height:34px;border:0.5px solid var(--dsw-alias-border-l4,#8884);background:var(--dsw-alias-bg-layer-3,transparent);border-radius:var(--dsw-radius-md,8px);padding:0 12px;min-width:0;font:inherit;font-size:13px;line-height:1.5}.yxsl-input[type=color]{width:42px;padding:3px}
.yxsl-palette{display:flex;flex-wrap:wrap;gap:8px}.yxsl-swatch{width:28px;height:28px;border-radius:50%;border:3px solid transparent;background:var(--tag);box-shadow:inset 0 0 0 1px #0001;position:relative}.yxsl-swatch[aria-pressed=true],.yxsl-colorpick[data-active=true]{outline:2px solid var(--tag);outline-offset:2px}.yxsl-swatch[aria-pressed=true]:after{content:'✓';color:#fff;text-shadow:0 1px 3px #0008;font-size:15px;font-weight:600}.yxsl-colorpick{display:inline-flex;padding:0;cursor:pointer}.yxsl-colorpick input{position:absolute;inset:0;width:100%;height:100%;opacity:0;padding:0;border:0;cursor:pointer}
.yxsl-chip{border:0;border-radius:5px;padding:3px 7px;display:inline-flex;align-items:center;gap:5px;background:color-mix(in srgb,var(--tag) 12%,transparent);color:var(--dsw-alias-label-primary,inherit);max-width:100%;overflow:hidden}.yxsl-chip span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.yxsl-hover{display:flex;flex-wrap:wrap;gap:6px}.yxsl-hover .yxsl-chip{padding:1px 6px;gap:4px;font-size:12px;line-height:16px;color:#fff}
.yxsl-settings{max-width:760px;font-size:13px;line-height:1.5}.yxsl-lead{display:flex;flex-direction:column;gap:4px;margin:0 0 4px}.yxsl-actions{display:flex;padding-top:12px}.yxsl-card{padding:4px 0 0}.yxsl-field{display:flex;flex-direction:column;gap:6px;padding:12px 0;border-bottom:0.5px solid var(--dsw-alias-border-l2,#8883)}.yxsl-fieldhead{display:flex;align-items:center;gap:8px}.yxsl-switch{display:inline-flex;align-items:center;gap:6px;cursor:pointer;white-space:nowrap}.yxsl-switch input{margin:0}.yxsl-label{flex:1;min-width:0;font-size:13px;font-weight:500;line-height:1.5}.yxsl-tagrow{display:flex;align-items:center;gap:8px;padding:10px 0;border-bottom:0.5px solid var(--dsw-alias-border-l2,#8882)}.yxsl-tagrow:last-child{border-bottom:0}.yxsl-order{display:inline-flex}.yxsl-order button{width:24px;height:24px;padding:0}.yxsl button.yxsl-count,.yxsl span.yxsl-count{border:0;background:none;padding:0;font-size:12px;line-height:1.5;font-weight:400;color:var(--dsw-alias-label-tertiary,#888);opacity:1;text-align:left}.yxsl button.yxsl-unlink{width:22px;height:22px;padding:0;display:inline-flex;align-items:center;justify-content:center;line-height:0;flex:none;color:var(--dsw-alias-label-tertiary,#888)}.yxsl-sessions{display:flex;flex-direction:column;padding:2px 0 8px}.yxsl-session{display:flex;align-items:center;gap:8px;min-width:0;padding:6px 0}.yxsl-session b{font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.yxsl-mark{flex:none;border-radius:4px;padding:0 5px;font-size:11px;line-height:18px;color:var(--dsw-alias-label-secondary,#666);background:var(--dsw-alias-bg-layer-4,#8881)}
.yxsl-backdrop{position:fixed;inset:0;z-index:2200;background:#0004;display:grid;place-items:center;padding:20px}.yxsl-dialog{background:var(--dsw-specific-menu,#fff);color:var(--dsw-alias-label-primary,#222);border:1px solid var(--dsw-alias-border-l1,#8884);border-radius:16px;padding:22px;width:min(440px,100%);max-height:85vh;overflow:auto;box-shadow:0 20px 80px #0004;font-size:13px;line-height:1.5}.yxsl-dialog h2{font-size:15px;font-weight:600;margin:0}.yxsl-error{color:var(--dsw-alias-label-error,#e44848);font-size:12px;line-height:1.5;white-space:pre-wrap}.yxsl-danger{color:var(--dsw-alias-label-error,#e44848)!important}
.yxsl-filter{padding:0;font-size:13px;line-height:20px;font-weight:400;color:var(--dsw-alias-label-primary)}.yxsl-filter:before{content:'';display:block;height:.5px;margin:3px 8px;background:var(--dsw-alias-border-l2,#8883)}.yxsl-filterlabel,.yxsl-filterhint{padding:3px 8px;font-size:11px;line-height:15px;font-weight:400;color:var(--dsw-alias-label-tertiary,#888)}.yxsl-filterhint{margin:0}.yxsl-filterlist{max-height:210px;overflow:auto;display:flex;flex-direction:column}.yxsl-filteritem{border:0;background:transparent;text-align:left;display:flex;align-items:center;gap:6px;width:100%;min-height:30px;padding:4px 8px;border-radius:var(--dsw-radius-md,8px);font-size:13px;line-height:20px;font-weight:400}.yxsl-filteritem:hover,.yxsl-filteritem:focus-visible{background:var(--dsw-alias-interactive-bg-hover,#8882);outline:none}.yxsl-filtericon,.yxsl-filtercheck{display:inline-flex;flex:none;width:14px;height:14px;align-items:center;justify-content:center}.yxsl-filtercheck{margin-inline-start:auto}.yxsl-filter select{height:30px;font-size:13px;line-height:20px}
.yxsl-tagmenu{display:flex;flex-direction:column;width:max-content;min-width:min(136px,calc(100vw - 32px));max-width:min(352px,calc(100vw - 32px))}.yxsl-tagmenuitem{display:flex;align-items:center;gap:6px;width:100%;min-height:34px;padding:6px 8px;border:0;border-radius:var(--dsw-radius-md,8px);background:transparent;color:var(--dsw-alias-label-primary,#222);cursor:pointer;font-size:13px;line-height:20px;text-align:left}.yxsl-tagmenuitem:focus-visible:not(:disabled):not([aria-disabled="true"]){background:var(--dsw-alias-interactive-bg-hover,#8882);outline:none}.yxsl-tagmenuitem:disabled,.yxsl-tagmenuitem[aria-disabled="true"]{opacity:.4;cursor:not-allowed}@media (hover:hover){.yxsl-tagmenuitem:hover:not(:disabled):not([aria-disabled="true"]){background:var(--dsw-alias-interactive-bg-hover,#8882)}}.yxsl-tagmenuicon,.yxsl-tagmenucheck{display:inline-flex;flex:none;width:14px;height:14px;align-items:center;justify-content:center}.yxsl-tagmenuicon{color:var(--dsw-alias-menu-icon,#888)}.yxsl-tagmenuplus{display:inline-flex;flex:none;width:14px;height:14px;align-items:center;justify-content:center;font-size:16px;line-height:1;color:var(--dsw-alias-menu-icon,#888)}.yxsl-tagmenulabel{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.yxsl-tagmenucheck{margin-inline-start:auto;color:var(--dsw-alias-label-primary,#222)}.yxsl-tagmenuseparator{height:.5px;margin:3px 8px;background:var(--dsw-alias-border-l2,#8883)}
.yxsl-marks{display:inline-flex;gap:3px;align-items:center;flex:none}.yxsl-title-color{color:var(--yxsl-color)!important}
.yxsl-row-action{flex:none;display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;margin:-4px;border:0;border-radius:var(--dsw-radius-xs);padding:0;background:transparent;cursor:pointer;color:var(--dsw-alias-label-tertiary)}.yxsl-row-action:focus-visible{outline-offset:-2px}@media (hover:hover){.yxsl-row-action:hover{color:var(--dsw-alias-label-primary)}}
.yxsl-empty{padding:18px 0;text-align:center;color:var(--dsw-alias-label-tertiary,#888)}
`;
    return {
      // Exposed pure helpers permit regression tests without a browser or private APIs.
      matches, filterSnapshot, autoDismissOnMouseLeave, handleTagMenuTab,
      tagSubmenuClick, tagSubmenuIntent, guardTagSubmenuClicks,
      pointerInCorridor, tagSubmenuState, guardTagSubmenuHover,
      protectOrder, filterSearch, sessionRows,
      inject: ['slots', 'contextMenus', 'uiWorkspace', 'locale'],
      apply(ctx) {
        let alive = true, reading, requestSerial = 0, timer, tagTrigger = null;
        const data = source(EMPTY), sessions = source({ ready: false, items: [], archived: [] });
        const ui = source({ loading: true, error: null, pending: false, modal: null, menuHost: null, adapter: false, expanded: [] });
        const filter = source({ ids: [], mode: 'any', untagged: false });
        const locale = ctx.locale;
        const localeState = source(locale && typeof locale.getSnapshot === 'function'
          ? locale.getSnapshot() : { active: 'zh', locales: [], revision: 0 });
        const useLocale = () => {
          React.useSyncExternalStore(localeState.subscribe, localeState.getSnapshot, localeState.getSnapshot);
          return t;
        };
        const language = () => {
          const active = localeState.getSnapshot()?.active;
          return typeof active === 'string' && active.toLowerCase().startsWith('zh') ? 'zh' : 'en';
        };
        const t = (key, params) => {
          const dict = MESSAGES[language()] || MESSAGES.en;
          return interpolate(dict[key] ?? MESSAGES.en[key] ?? key, params);
        };
        if (locale && typeof locale.register === 'function') {
          ctx.effect(() => locale.register(NS, { zh: MESSAGES.zh, en: MESSAGES.en }), 'session-labels: dictionaries');
        }
        if (locale && typeof locale.subscribe === 'function') {
          ctx.effect(() => locale.subscribe(() => localeState.set(locale.getSnapshot())), 'session-labels: locale');
        }
        const updateUI = patch => {
          const previous = ui.getSnapshot();
          if (Object.keys(patch).some(key => previous[key] !== patch[key])) ui.set({ ...previous, ...patch });
        };
        const useSource = s => React.useSyncExternalStore(s.subscribe, s.getSnapshot, s.getSnapshot);
        function setData(next) {
          if (!alive || next.revision <= data.getSnapshot().revision) return;
          data.set(next);
          const f = filter.getSnapshot(), ids = f.ids.filter(id => next.tags.some(tag => tag.id === id));
          if (ids.length !== f.ids.length) setFilter({ ...f, ids });
        }
        function setFilter(next) {
          filter.set(next);
          try { sessionStorage.setItem(NS + ':filter', JSON.stringify(next)); } catch { /* private browsing */ }
        }
        try {
          const saved = JSON.parse(sessionStorage.getItem(NS + ':filter') || 'null');
          if (Array.isArray(saved?.ids) && saved.ids.every(id => typeof id === 'string') && ['any', 'all'].includes(saved.mode)) filter.set({ ids: saved.ids, mode: saved.mode, untagged: saved.untagged === true });
        } catch { /* nonessential window-local preference */ }
        async function api(command) {
          const response = await fetch('./dsh-session-labels/api', { credentials: 'same-origin', cache: 'no-store',
            ...(command ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(command) } : {}) });
          const value = await response.json();
          if (!response.ok) {
            const error = new Error(value.error || `HTTP ${response.status}`);
            error.code = value.code || ''; error.status = response.status;
            throw error;
          }
          return value;
        }
        function errorText(error) {
          if (!error) return '';
          if (error.code) {
            const key = errorKey(error.code);
            const dict = MESSAGES[language()] || MESSAGES.en;
            if (dict[key] !== undefined || MESSAGES.en[key] !== undefined) return t(key);
          }
          return error.message || '';
        }
        const setError = error => error ? { code: error.code || '', message: error.message || '' } : null;
        async function refresh() {
          if (reading) return reading;
          const serial = ++requestSerial;
          reading = api().then(value => { if (alive && serial === requestSerial) { setData(value); if (value.sessions) sessions.set(value.sessions); updateUI({ loading: false, error: null }); } })
            .catch(error => { if (alive) updateUI({ loading: false, error: setError(error) }); })
            .finally(() => { reading = undefined; });
          return reading;
        }
        async function mutate(command) {
          if (ui.getSnapshot().pending) return false;
          updateUI({ pending: true, error: null });
          ++requestSerial;
          try {
            const value = await api(command);
            if (alive) {
              setData(value);
              if (value.sessions) sessions.set(value.sessions);
              if (command?.op === 'reset') {
                setFilter({ ids: [], mode: 'any', untagged: false });
                try { sessionStorage.removeItem(NS + ':filter'); } catch { /* private browsing */ }
              }
            }
            return true;
          }
          catch (error) { if (alive) { updateUI({ error: setError(error) }); ctx.contextMenus.notify(t('notify.error', { message: errorText(error) }), false); } return false; }
          finally { if (alive) updateUI({ pending: false, loading: false }); }
        }
        function openModal(modal) { ctx.contextMenus.close(); updateUI({ modal, error: null }); }
        function closeModal() { if (!ui.getSnapshot().pending) updateUI({ modal: null }); }
        function Palette({ value, onChange }) {
          const tr = useLocale();
          return h('div', { className: 'yxsl-palette', 'aria-label': tr('palette.aria') }, ...COLORS.map((color, index) =>
            h('button', { key: color, type: 'button', className: 'yxsl-swatch', style: { '--tag': color },
              title: tr(`color.${COLOR_KEYS[index]}`), 'aria-label': tr(`color.${COLOR_KEYS[index]}`), 'aria-pressed': value === color, onClick: () => onChange(color) })));
        }
        function Editor({ tag, sessionId, onDone }) {
          const tr = useLocale();
          const [name, setName] = React.useState(tag?.name || '');
          const [color, setColor] = React.useState(tag?.color || COLORS[0]);
          const status = useSource(ui);
          return h('form', { className: 'yxsl-stack', onSubmit: async event => {
            event.preventDefault();
            if (await mutate(tag ? { op: 'update', id: tag.id, name, color, expected: { name: tag.name, color: tag.color } }
              : { op: 'create', name, color, ...(sessionId ? { sessionId } : {}) })) onDone?.();
          } }, h('label', { className: 'yxsl-stack', style: { gap: 6 } }, tr('editor.name'),
            h('input', { className: 'yxsl-input', value: name, maxLength: 64, required: true, autoFocus: true,
              placeholder: tr('editor.placeholder'), onChange: event => setName(event.target.value) })),
          h(Palette, { value: color, onChange: setColor }),
          h('div', { className: 'yxsl-row' }, h('span', {}, tr('editor.customColor')), h('label', { className: 'yxsl-swatch yxsl-colorpick', style: { '--tag': color },
            'data-active': COLORS.includes(color) ? undefined : 'true', title: tr('editor.currentCustomColor') },
          h('input', { type: 'color', value: color, 'aria-label': tr('editor.customColor'), onChange: event => setColor(event.target.value.toUpperCase()) })),
            h('span', { className: 'yxsl-chip', style: { '--tag': color } }, h(TagIcon, { color, size: 14, filled: true }), h('span', {}, name || tr('editor.preview')))),
          status.error && h('p', { role: 'alert', className: 'yxsl-error' }, errorText(status.error)),
          h('div', { className: 'yxsl-row', style: { justifyContent: 'flex-end' } },
            h('button', { type: 'button', className: 'yxsl-btn', disabled: status.pending, onClick: onDone }, tr('editor.cancel')),
            h('button', { type: 'submit', className: 'yxsl-btn', disabled: status.pending || !name.trim() }, status.pending ? tr('editor.saving') : sessionId && !tag ? tr('editor.createAndTag') : tr('editor.save'))));
        }
        function FilterPanel() {
          const tr = useLocale();
          const state = useSource(data), f = useSource(filter), status = useSource(ui);
          const role = 'menuitemcheckbox';
          function item(label, checked, action, tag) {
            return h('button', { key: tag?.id || label, type: 'button', role, 'aria-checked': checked,
              className: 'yxsl-filteritem', disabled: !status.adapter, onClick: event => {
                event.stopPropagation();
                action();
                // The menu list is portaled, so its own outside-pointer handler is the native close.
                document.body.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerId: 1, pointerType: 'mouse' }));
              } },
            h('span', { className: 'yxsl-filtericon' }, tag ? h(TagIcon, { size: 14, color: tone(tag.color), filled: true }) : null),
            h('span', { className: 'yxsl-grow' }, label),
            h('span', { className: 'yxsl-filtercheck' }, checked ? '✓' : ''));
          }
          return h('div', { className: 'yxsl yxsl-filter', onKeyDown: event => { if (event.key !== 'Escape') event.stopPropagation(); } },
            h('div', { className: 'yxsl-filterlabel' }, tr('filter.label')),
            !status.adapter && h('p', { className: 'yxsl-error' }, tr('filter.unsupported')),
            h('div', { className: 'yxsl-filterlist' },
              item(tr('filter.all'), !f.ids.length && !f.untagged, () => setFilter({ ids: [], mode: f.mode, untagged: false })),
              item(tr('filter.untagged'), f.untagged, () => setFilter({ ids: [], mode: f.mode, untagged: !f.untagged })),
              ...state.tags.map(tag => item(tag.name, f.ids.includes(tag.id), () => setFilter({ ...f, untagged: false,
                ids: f.ids.includes(tag.id) ? f.ids.filter(id => id !== tag.id) : [...f.ids, tag.id] }), tag))),
            f.ids.length > 1 && h('label', { className: 'yxsl-row yxsl-muted', style: { marginTop: 8 } }, tr('filter.match'),
              h('select', { value: f.mode, onChange: event => setFilter({ ...f, mode: event.target.value }) },
                h('option', { value: 'any' }, tr('filter.any')), h('option', { value: 'all' }, tr('filter.allMatch')))),
            !state.tags.length && h('p', { className: 'yxsl-filterhint' }, tr('filter.empty')));
        }
        function openSession(sessionId, close) {
          const workspace = ctx.uiWorkspace || ctx.get?.('uiWorkspace');
          const open = workspace && workspace.openSession;
          if (typeof open !== 'function') { ctx.contextMenus.notify(t('notify.noOpenSession'), false); return; }
          try {
            Promise.resolve(open.call(workspace, sessionId)).then(() => { if (typeof close === 'function') close(); }, error => {
              ctx.contextMenus.notify(t('notify.openSessionFailed', { error: error && error.message || error }), false);
            });
          } catch (error) { ctx.contextMenus.notify(t('notify.openSessionFailed', { error: error.message || error }), false); }
        }
        function Settings({ close }) {
          const tr = useLocale();
          const state = useSource(data), status = useSource(ui);
          React.useEffect(() => () => updateUI({ expanded: [] }), []);
          const appearance = state.appearance === 'marks' ? 'marks' : 'tint';
          const catalog = useSource(sessions);
          const defaultTag = state.tags.find(tag => tag.id === state.defaultTagId) || null;
          const when = value => value ? new Intl.DateTimeFormat('zh-CN', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' }).format(value) : '';
          return h('section', { className: 'yxsl yxsl-settings' },
            h('div', { className: 'yxsl-lead' },
              h('p', { className: 'yxsl-muted' }, tr('settings.lead1')),
              h('p', { className: 'yxsl-muted' }, tr('settings.lead2'))),
            status.error && h('div', { className: 'yxsl-error', role: 'alert' }, errorText(status.error), ' ', h('button', { className: 'yxsl-btn', onClick: refresh }, tr('settings.retry'))),
            h('div', { className: 'yxsl-field' },
              h('label', { className: 'yxsl-fieldhead' }, h('span', { className: 'yxsl-label' }, tr('settings.appearance')),
                h('select', { className: 'yxsl-input', value: appearance, disabled: status.pending || status.loading,
                  onChange: event => mutate({ op: 'appearance', value: event.target.value }) },
                h('option', { value: 'tint' }, tr('settings.tint')),
                h('option', { value: 'marks' }, tr('settings.marks')))),
              h('p', { className: 'yxsl-muted' }, appearance === 'marks'
                ? tr('settings.marksHint')
                : tr('settings.tintHint'))),
            h('div', { className: 'yxsl-field' },
              h('div', { className: 'yxsl-fieldhead' },
                h('span', { className: 'yxsl-label' }, tr('settings.multi')),
                h('label', { className: 'yxsl-switch' },
                  h('input', { type: 'checkbox', checked: state.multiEnabled === true, disabled: status.pending || status.loading,
                    'aria-label': tr('settings.multiAria'),
                    onChange: event => mutate({ op: 'multi', enabled: event.target.checked }) }),
                  state.multiEnabled === true ? tr('settings.on') : tr('settings.off'))),
              h('p', { className: 'yxsl-muted' }, state.multiEnabled === true
                ? tr('settings.multiOnHint')
                : tr('settings.multiOffHint'))),
            h('div', { className: 'yxsl-field' },
              h('div', { className: 'yxsl-fieldhead' },
                h('span', { className: 'yxsl-label' }, tr('settings.default')),
                h('label', { className: 'yxsl-switch' },
                  h('input', { type: 'checkbox', checked: state.defaultEnabled === true, disabled: status.pending || status.loading || (!state.tags.length && !state.defaultEnabled),
                    'aria-label': tr('settings.defaultAria'),
                    onChange: event => mutate({ op: 'default', enabled: event.target.checked }) }),
                  state.defaultEnabled ? tr('settings.on') : tr('settings.off'))),
              h('select', { className: 'yxsl-input', value: defaultTag ? defaultTag.id : '', disabled: status.pending || status.loading || !state.tags.length,
                'aria-label': tr('settings.default'),
                onChange: event => mutate({ op: 'default', tagId: event.target.value }) },
              h('option', { value: '', disabled: true }, state.tags.length ? tr('settings.defaultPlaceholder') : tr('settings.defaultNoTags')),
              ...state.tags.map(tag => h('option', { key: tag.id, value: tag.id }, tag.name))),
              h('p', { className: 'yxsl-muted' }, state.defaultEnabled && defaultTag
                ? tr('settings.defaultHintOn')
                : tr('settings.defaultHintOff'))),
            h('div', { className: 'yxsl-card' }, status.loading ? tr('settings.loading') : !state.tags.length ? h('div', { className: 'yxsl-empty' }, tr('settings.empty')) :
              state.tags.map((tag, index) => {
                const rows = sessionRows(state.assignments, tag.id, catalog.items, catalog.archived,
                  { deleted: tr('settings.deletedSessionTitle'), untitled: tr('settings.untitledSessionTitle') });
                const deleted = rows.filter(row => row.state === 'deleted').length;
                const archived = rows.filter(row => row.state === 'archived').length;
                const open = status.expanded.includes(tag.id);
                const count = deleted || archived
                  ? tr('settings.countWithDetail', { n: rows.length, detail: [deleted && tr('settings.deletedCount', { n: deleted }), archived && tr('settings.archivedCount', { n: archived })].filter(Boolean).join(tr('settings.listSeparator')) })
                  : tr('settings.count', { n: rows.length });
                return h('div', { key: tag.id },
                  h('div', { className: 'yxsl-tagrow' },
                    h('span', { className: 'yxsl-chip', style: { '--tag': tone(tag.color) } }, h(TagIcon, { color: tone(tag.color), filled: true }), h('span', {}, tag.name)),
                    rows.length ? h('button', { className: 'yxsl-count yxsl-grow', 'aria-expanded': open, onClick: () => updateUI({ expanded: open ? status.expanded.filter(id => id !== tag.id) : [...status.expanded, tag.id] }) }, count) : h('span', { className: 'yxsl-count yxsl-grow' }, count),
                    h('button', { className: 'yxsl-btn', title: tr('settings.pruneTitle'), 'aria-label': tr('settings.pruneAria', { name: tag.name }), disabled: !deleted && !archived || status.pending, onClick: () => mutate({ op: 'prune', id: tag.id }) }, tr('settings.prune')),
                    h('button', { className: 'yxsl-btn', onClick: () => openModal({ kind: 'edit', tag }) }, tr('settings.edit')),
                    h('button', { className: 'yxsl-btn yxsl-danger', onClick: () => openModal({ kind: 'remove', tag }) }, tr('settings.delete')),
                    h('span', { className: 'yxsl-order' },
                      h('button', { className: 'yxsl-btn', 'aria-label': tr('settings.moveUpAria', { name: tag.name }), disabled: !index || status.pending, onClick: () => mutate({ op: 'move', id: tag.id, direction: 'up' }) }, '↑'),
                      h('button', { className: 'yxsl-btn', 'aria-label': tr('settings.moveDownAria', { name: tag.name }), disabled: index === state.tags.length - 1 || status.pending, onClick: () => mutate({ op: 'move', id: tag.id, direction: 'down' }) }, '↓'))),
                  open && h('div', { className: 'yxsl-sessions' }, rows.map(row => h('div', { key: row.id, className: 'yxsl-session' },
                    row.state === 'deleted' ? h('b', { className: 'yxsl-grow' }, row.title)
                      : h('button', { type: 'button', className: 'yxsl-open yxsl-grow', title: tr('settings.openSession'), onClick: () => openSession(row.id, close) }, row.title),
                    row.state !== 'active' && h('span', { className: 'yxsl-mark' }, row.state === 'deleted' ? tr('settings.deleted') : tr('settings.archived')),
                    h('span', { className: 'yxsl-muted' }, [when(row.updatedAt), row.workspace].filter(Boolean).join(' · ')),
                    h('button', { className: 'yxsl-btn yxsl-unlink', title: tr('settings.unlink'), 'aria-label': tr('settings.unlinkAria'), disabled: status.pending, onClick: () => mutate({ op: 'assign', sessionId: row.id, id: tag.id, enabled: false }) },
                      h('svg', { width: 11, height: 11, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', 'aria-hidden': true },
                        h('path', { d: 'M6 6l12 12M18 6L6 18' })))))));
              })),
            h('div', { className: 'yxsl-field' },
              h('div', { className: 'yxsl-fieldhead' },
                h('span', { className: 'yxsl-label' }, tr('settings.reset')),
                h('button', { className: 'yxsl-btn yxsl-danger', disabled: status.pending || status.loading, onClick: () => openModal({ kind: 'reset' }) }, tr('settings.resetAction'))),
              h('p', { className: 'yxsl-muted' }, tr('settings.resetHint'))),
            h('div', { className: 'yxsl-actions' },
              h('button', { className: 'yxsl-btn yxsl-create', onClick: () => openModal({ kind: 'create' }) },
                h('svg', { width: 14, height: 14, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', 'aria-hidden': true }, h('path', { d: 'M12 5v14M5 12h14' })),
                tr('settings.create'))));
        }
        function Marks({ sessionId }) {
          const tr = useLocale();
          const state = useSource(data);
          const ids = new Set(idsFor(state, sessionId));
          const tags = state.tags.filter(tag => ids.has(tag.id));
          const shown = state.appearance === 'marks' ? tags : tags.slice(1);
          if (!shown.length) return null;
          const label = shown.map(tag => tag.name).join(language() === 'zh' ? '、' : ', ');
          return h('span', { className: 'yxsl-marks', title: label, 'aria-label': tr('marks.aria', { labels: label }) },
            ...shown.map(tag => h(TagIcon, { key: tag.id, size: 12, color: tone(tag.color), filled: true })));
        }
        function TagButton({ sessionId, displayTitle }) {
          const tr = useLocale();
          const active = useSource(ctx.contextMenus.active);
          const expanded = active?.kind === NS && active.value.sessionId === sessionId;
          return h('button', { type: 'button', className: 'yxsl-row-action', title: tr('submenu.label'), 'aria-label': tr('submenu.label'),
            'aria-haspopup': 'menu', 'aria-expanded': expanded, 'data-context-menu-trigger': '',
            onPointerDown: event => event.stopPropagation(), onDoubleClick: event => event.stopPropagation(),
            onClick: event => {
              event.stopPropagation();
              const button = event.currentTarget, rect = button.getBoundingClientRect();
              button.focus({ preventScroll: true });
              tagTrigger = button;
              ctx.contextMenus.open({ kind: NS, value: { sessionId, displayTitle } }, { x: rect.left, y: rect.bottom });
            } }, h(TagIcon, { size: 14 }));
        }
        // 会话菜单的「标签」恢复为原生 children 子菜单：悬停时在右侧展开，
        // 和其他带箭头的条目一致。原生子菜单行被点击后本来会关闭整个菜单；
        // 捕获阶段的点击拦截（见 guardTagSubmenuClicks）让打标行只切换标签、
        // 不触发关闭，所以可连续多选。菜单与子菜单本身仍用原生实现。
        function tagActions(sessionId) {
          const tr = t;
          const state = data.getSnapshot(), status = ui.getSnapshot(), tags = idsFor(state, sessionId);
          return [
            // 保存期间不要把标签行设为 disabled：首次打标会新增顶层「清除此会话标签」，
            // 原生菜单在页脚行数变化时会重跑 autoFocus；若被点的行同时因 disabled 失焦，
            // 焦点会被拉回主菜单并收起子菜单。写入中的点击已由拦截逻辑忽略。
            ...state.tags.map(tag => ({ id: `tag-${tag.id}`, label: `${tags.includes(tag.id) ? '✓  ' : ''}${tag.name}`,
              icon: { key: `${NS}.color`, src: tone(tag.color) },
              run: async () => { await mutate({ op: 'assign', sessionId, id: tag.id, enabled: !tags.includes(tag.id) }); } })),
            { id: 'create', label: tr('submenu.create'), icon: { key: `${NS}.plus` }, separatorBefore: !!state.tags.length,
              disabled: status.loading || status.pending,
              run: () => { ctx.contextMenus.close(); openModal({ kind: 'create', sessionId }); } },
            ...(tags.length ? [{ id: 'clear', label: tr('submenu.clear'), icon: { key: `${NS}.clear` }, disabled: status.pending,
              run: async () => { await mutate({ op: 'clear', sessionId }); } }] : [])
          ];
        }
        // Hover-button tag popup: plain buttons rather than native action items so
        // multiple toggles stay available; leaving the card with a mouse dismisses
        // it after a short grace period. The right-click entry uses a native submenu.
        function tagMenuItem({ key, label, checkable = true, checked = false, icon, disabled, onSelect }) {
          return h('button', { key, type: 'button', role: checkable ? 'menuitemcheckbox' : 'menuitem', className: 'yxsl-tagmenuitem',
            'aria-label': label, 'aria-checked': checkable ? checked : undefined,
            'aria-disabled': disabled ? 'true' : undefined,
            onClick: () => disabled ? undefined : onSelect() },
          h('span', { className: 'yxsl-tagmenuicon', 'aria-hidden': true }, icon),
          h('span', { className: 'yxsl-tagmenulabel' }, label),
          checked && h('span', { className: 'yxsl-tagmenucheck', 'aria-hidden': true },
            h('svg', { width: 14, height: 14, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
              h('path', { d: 'M4.5 12.5l5 5 10-11' }))));
        }
        function TagMenu({ target, dismiss }) {
          const tr = useLocale();
          const state = useSource(data), status = useSource(ui);
          const sessionId = target?.value?.sessionId;
          const root = React.useRef(null);
          const dismissRef = React.useRef(dismiss);
          dismissRef.current = dismiss;
          React.useEffect(() => {
            // `role="menu"` is only present while the card is visible (the primitive
            // removes it during the opening phase in newer DSH), so prefer the
            // context-menu marker that the card carries as soon as it mounts.
            const surface = root.current?.closest?.('[data-context-menu]')
              ?? root.current?.closest?.('[role="menu"]')
              ?? root.current;
            if (!surface) return;
            const anchor = tagTrigger && tagTrigger.isConnected !== false ? tagTrigger : null;
            return autoDismissOnMouseLeave(surface, () => dismissRef.current?.(), { anchor });
          }, [sessionId]);
          if (!sessionId) return null;
          const assigned = idsFor(state, sessionId);
          return h('div', { ref: root, className: 'yxsl yxsl-tagmenu',
            'aria-busy': status.loading || status.pending ? 'true' : undefined,
            onKeyDownCapture: event => handleTagMenuTab(event, root.current, document) },
            ...state.tags.map(tag => tagMenuItem({ key: tag.id, label: tag.name, checked: assigned.includes(tag.id),
              icon: h(TagIcon, { size: 14, color: tone(tag.color), filled: true }), disabled: status.pending,
              onSelect: () => mutate({ op: 'assign', sessionId, id: tag.id, enabled: !assigned.includes(tag.id) }) })),
            state.tags.length > 0 && h('div', { key: 'separator', className: 'yxsl-tagmenuseparator', role: 'separator' }),
            h('button', { key: 'create', type: 'button', role: 'menuitem', className: 'yxsl-tagmenuitem',
              disabled: status.loading || status.pending, onClick: () => openModal({ kind: 'create', sessionId }) },
            h('span', { className: 'yxsl-tagmenuplus', 'aria-hidden': true }, '＋'), h('span', { className: 'yxsl-tagmenulabel' }, tr('submenu.create'))),
            assigned.length > 0 && tagMenuItem({ key: 'clear', label: tr('submenu.clear'), checkable: false,
              icon: h(TagOffIcon, { size: 14, color: 'currentColor' }), disabled: status.pending,
              onSelect: () => {
                // 清除后这一行会被卸载，先把焦点交给首个标签行，避免菜单仍开着却丢失键盘位置。
                root.current?.querySelector?.('button.yxsl-tagmenuitem')?.focus?.({ preventScroll: true });
                return mutate({ op: 'clear', sessionId });
              } }));
        }
        function Hover({ sessionId }) {
          const state = useSource(data);
          return h('div', { className: 'yxsl yxsl-hover' }, ...idsFor(state, sessionId).map(id => {
            const tag = state.tags.find(tag => tag.id === id);
            return tag && h('span', { key: id, className: 'yxsl-chip', style: { '--tag': tone(tag.color) } }, h(TagIcon, { size: 12, color: tone(tag.color) }), tag.name);
          }));
        }
        function Modal({ modal }) {
          const tr = useLocale();
          const ref = React.useRef(null), status = useSource(ui);
          const [resetStage, setResetStage] = React.useState(1);
          React.useEffect(() => {
            const previous = document.activeElement;
            const el = ref.current;
            el.querySelector('input,button,select')?.focus();
            const key = event => {
              if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); closeModal(); }
              if (event.key !== 'Tab') return;
              const controls = [...el.querySelectorAll('button:not(:disabled),input:not(:disabled),select:not(:disabled),[tabindex="0"]')];
              const first = controls[0], last = controls.at(-1);
              if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
              else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
            };
            document.addEventListener('keydown', key, true);
            return () => { document.removeEventListener('keydown', key, true); if (previous?.isConnected) previous.focus(); };
          }, []);
          const titleKey = { create: 'modal.create', edit: 'modal.edit', remove: 'modal.remove', reset: resetStage === 1 ? 'reset.title' : 'reset.titleFinal' }[modal.kind];
          const title = tr(titleKey || 'modal.create');
          return h('div', { className: 'yxsl yxsl-backdrop', onPointerDown: event => { if (event.target === event.currentTarget) closeModal(); } },
            h('div', { ref, role: 'dialog', 'aria-modal': true, 'aria-label': title, className: 'yxsl-dialog yxsl-stack' },
              h('div', { className: 'yxsl-row' }, h(TagIcon, { size: 20 }), h('h2', { className: 'yxsl-grow' }, title),
                h('button', { className: 'yxsl-btn', 'aria-label': tr('modal.close'), onClick: closeModal, disabled: status.pending }, '×')),
              ['create', 'edit'].includes(modal.kind) && h(Editor, { tag: modal.tag, sessionId: modal.sessionId, onDone: closeModal }),
              modal.kind === 'remove' && h(React.Fragment, {}, h('p', {}, tr('modal.removeMessage', { name: modal.tag.name })),
                status.error && h('p', { role: 'alert', className: 'yxsl-error' }, errorText(status.error)),
                h('button', { className: 'yxsl-btn yxsl-danger', disabled: status.pending, onClick: async () => {
                  if (await mutate({ op: 'remove', id: modal.tag.id })) closeModal();
                } }, tr('modal.removeConfirm'))),
              modal.kind === 'reset' && h(React.Fragment, {},
                h('p', {}, tr(resetStage === 1 ? 'reset.body' : 'reset.finalBody')),
                status.error && h('p', { role: 'alert', className: 'yxsl-error' }, errorText(status.error)),
                h('div', { className: 'yxsl-row', style: { justifyContent: 'flex-end' } },
                  h('button', { type: 'button', className: 'yxsl-btn', disabled: status.pending, onClick: closeModal }, tr('reset.cancel')),
                  resetStage === 1
                    ? h('button', { type: 'button', className: 'yxsl-btn', disabled: status.pending, onClick: () => setResetStage(2) }, tr('reset.continue'))
                    : h('button', { type: 'button', className: 'yxsl-btn yxsl-danger', disabled: status.pending, onClick: async () => {
                      if (await mutate({ op: 'reset' })) { setResetStage(1); closeModal(); }
                    } }, tr('reset.confirm'))))));
        }
        function Overlay() {
          const status = useSource(ui);
          return h(React.Fragment, {}, status.modal && createPortal(h(Modal, { key: status.modal.kind + (status.modal.tag?.id || ''), modal: status.modal }), document.body),
            status.menuHost?.isConnected && createPortal(h(FilterPanel), status.menuHost));
        }
        function put(name, component, extra = {}) {
          ctx.slots.inject(name, () => ctx.slots.register({ name, id: NS, order: 10000, ...extra }, component));
        }
        put('settings.section', Settings, { label: () => t('section.label'), locale: NS });
        put('settings.section.icon', TagIcon);
        put('sidebar.session.row.trailing', Marks, { locale: NS });
        put('sidebar.session.row.hover', Hover, { locale: NS });
        // Same owner-managed hover strip as Archive (100) and Pin (200).
        put('sidebar.workspaces.session.row.action', TagButton, { order: 300, locale: NS });
        put('shell.overlay', Overlay, { locale: NS });
        ctx.effect(() => ctx.contextMenus.register({
          id: NS, target: 'session', order: 10000, observe: () => [data, ui, localeState],
          resolve: ({ sessionId }) => [{ id: 'tags', label: t('submenu.label'), icon: { key: NS }, separatorBefore: true,
            afterContent: true, children: tagActions(sessionId) },
          ...(idsFor(data.getSnapshot(), sessionId).length ? [{ id: 'clear', label: t('submenu.clear'), afterContent: true,
            icon: { key: `${NS}.clear` }, disabled: ui.getSnapshot().pending,
            run: async () => { await mutate({ op: 'clear', sessionId }); } }] : [])]
        }));
        // A plugin-owned target lets the shared native popup show the custom tag
        // panel, without resolving unrelated session actions or nesting a submenu.
        ctx.effect(() => ctx.contextMenus.register({
          id: NS, target: NS, order: 10000, resolve: () => []
        }));
        put('contextMenu.content', TagMenu, { key: NS });
        put('contextMenu.icon', TagIcon, { key: NS });
        put('contextMenu.icon', TagOffIcon, { key: `${NS}.clear` });
        put('contextMenu.icon', PlusIcon, { key: `${NS}.plus` });
        put('contextMenu.icon', ({ icon }) => h(TagIcon, { filled: true, color: /^#[\dA-F]{6}$/i.test(icon.src || '') ? icon.src : 'currentColor' }), { key: `${NS}.color` });
        // 原生子菜单行的点击在 React 委托层触发；在更早的捕获阶段拦下，
        // 选中标签后菜单保持打开，鼠标移出子菜单时由原生 PointerGrace 收起。
        ctx.effect(() => guardTagSubmenuClicks(document, hit => {
          const target = ctx.contextMenus.active.getSnapshot();
          if (target?.kind !== 'session') return null;
          const sessionId = target.value?.sessionId;
          if (!sessionId) return null;
          const action = tagSubmenuIntent(hit, data.getSnapshot(), sessionId,
            { create: t('submenu.create'), clear: t('submenu.clear') });
          if (!action) return null;
          return {
            run: () => {
              // 与原生行一致：一次写入未落地前，后续点击不改变状态，也不关闭菜单。
              if (ui.getSnapshot().pending) return;
              if (action.kind === 'clear') {
                // 清除后这行会消失；先把焦点留在子菜单剩余的标签行上，避免原生 autoFocus
                // 因顶层「清除此会话标签」条目消失而把焦点拉回主菜单、收起子菜单。
                const stay = hit.panel?.querySelector?.('button[role="menuitem"]:not([data-menu-back]):not(:disabled)');
                stay?.focus?.({ preventScroll: true });
                void mutate({ op: 'clear', sessionId });
                return;
              }
              const assigned = idsFor(data.getSnapshot(), sessionId).includes(action.id);
              void mutate({ op: 'assign', sessionId, id: action.id, enabled: !assigned });
            },
          };
        }));
        ctx.effect(() => guardTagSubmenuHover(document));

        // Narrow compatibility seam: decorate the existing workspace component and its
        // useSessions input BEFORE grouping/watermarks; never mutate the Host list.
        // Only this entry is touched, and unloading restores its previous component.
        ctx.slots.inject('sidebar.workspaces', () => {
          const saved = new Map();
          let busy = false;
          function bump() {
            // During plugin unload the slot context is already inactive; the
            // registry wakes restored components itself, so a refused bump is
            // harmless and must not surface as an unhandled plugin error.
            try {
              const dispose = ctx.slots.register({ name: 'sidebar.workspaces', priority: 987654 }, () => null);
              dispose();
            } catch { /* context disposed */ }
          }
          function adapt() {
            if (busy || !alive) return;
            busy = true;
            try {
              let changed = false;
              for (const entry of ctx.slots.entries('sidebar.workspaces')) {
                if (saved.has(entry) || typeof entry.component !== 'function' || !entry.children?.['sidebar.session.row.trailing']) continue;
                const Original = entry.component;
                function Browser(props) {
                  const state = useSource(data), f = useSource(filter);
                  const useFilteredSessions = React.useCallback((selector = value => value) => {
                    const original = props.useSessions(value => value);
                    const narrowed = React.useMemo(() => filterSnapshot(original, state, f), [original, state, f]);
                    return selector(narrowed);
                  }, [props.useSessions, state, f]);
                  // The native browser persists reconciled manual orders. Never save
                  // a filtered subset as the user's complete order or allow partial drag sorting.
                  const actions = React.useMemo(() => protectOrder(props.actions, f), [props.actions, f]);
                  const searchSessions = React.useCallback(async (...args) =>
                    filterSearch(await props.searchSessions(...args), state, f), [props.searchSessions, state, f]);
                  React.useEffect(() => { updateUI({ adapter: typeof props.useSessions === 'function' }); }, [props.useSessions]);
                  return h(Original, { ...props, actions, searchSessions,
                    ...(typeof props.useSessions === 'function' ? { useSessions: useFilteredSessions } : {}) });
                }
                saved.set(entry, { Original, Browser });
                entry.component = Browser;
                changed = true;
              }
              if (changed) bump();
            } finally { busy = false; }
          }
          const unsubscribe = ctx.slots.subscribe('sidebar.workspaces', adapt);
          adapt();
          return () => {
            unsubscribe();
            for (const [entry, pair] of saved) if (entry.component === pair.Browser) entry.component = pair.Original;
            bump();
            updateUI({ adapter: false });
          };
        });

        ctx.effect(() => {
          const style = document.createElement('style'); style.textContent = css; document.head.append(style);
          let queued = false;
          const touched = new Set();
          function scan() {
            queued = false;
            if (!alive) return;
            const state = data.getSnapshot();
            for (const row of document.querySelectorAll('[data-row-key^="session:"]')) {
              const id = row.getAttribute('data-row-key').slice(8), ids = new Set(idsFor(state, id));
              const tags = state.tags.filter(tag => ids.has(tag.id));
              const title = row.querySelector(':scope > span:nth-of-type(2)');
              row.classList.remove('yxsl-row-tint'); row.style.removeProperty('--yxsl-wash');
              if (title && tags.length && state.appearance !== 'marks') {
                title.classList.add('yxsl-title-color'); title.style.setProperty('--yxsl-color', tone(tags[0].color)); touched.add(row);
              } else if (touched.has(row)) {
                title?.classList.remove('yxsl-title-color'); title?.style.removeProperty('--yxsl-color'); touched.delete(row);
              }
            }
            for (const row of touched) if (!row.isConnected) touched.delete(row);
            // No public view-options slot in 0.2.2-rc.1. Identify only the native
            // archived-filter menu by its complete three-option semantic signature.
            // No CSS hashes, translated heading guesses, or React fiber traversal.
            const labels = [
              ['隐藏已归档', '全部对话（显示已归档）', '仅显示已归档'],
              ['Hide archived', 'All conversations (show archived)', 'Archived only'],
              ['アーカイブを非表示', 'すべての会話（アーカイブを表示）', 'アーカイブのみ'],
              ['Ocultar archivado', 'Todas las conversaciones (mostrar archivadas)', 'Sólo archivado'],
              ['Masquer les archives', 'Toutes les conversations (afficher les archives)', 'Archivé uniquement'],
              ['Archiviert ausblenden', 'Alle Gespräche (archiviert anzeigen)', 'Nur archiviert'],
              ['Скрыть в архиве', 'Все разговоры (показать в архиве)', 'Только в архиве'],
              ['Ocultar arquivado', 'Todas as conversas (mostrar arquivadas)', 'Somente arquivado'],
            ];
            let menuHost = null;
            for (const menu of document.querySelectorAll('[role="menu"]')) {
              const text = menu.textContent.replace(/\s/g, '');
              if (labels.some(group => group.every(label => text.includes(label.replace(/\s/g, ''))))) { menuHost = menu; break; }
            }
            if (ui.getSnapshot().menuHost !== menuHost) updateUI({ menuHost });
          }
          function schedule() { if (!queued) { queued = true; queueMicrotask(scan); } }
          const observer = new MutationObserver(schedule);
          observer.observe(document.body, { childList: true, subtree: true });
          const stopData = data.subscribe(schedule);
          scan();
          const wake = () => { if (!document.hidden) void refresh(); };
          window.addEventListener('focus', wake); document.addEventListener('visibilitychange', wake);
          void refresh(); timer = setInterval(wake, 5000);
          return () => {
            alive = false; ++requestSerial; clearInterval(timer); observer.disconnect(); stopData();
            window.removeEventListener('focus', wake); document.removeEventListener('visibilitychange', wake);
            style.remove();
            for (const row of touched) {
              row.classList.remove('yxsl-row-tint'); row.style.removeProperty('--yxsl-wash');
              const title = row.querySelector(':scope > span:nth-of-type(2)');
              title?.classList.remove('yxsl-title-color'); title?.style.removeProperty('--yxsl-color');
            }
          };
        });
      }
    };
  }
});
