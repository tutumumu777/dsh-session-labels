import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const NS = 'dsh-session-labels';
function harness() {
  const slots = [], menus = [], effects = [], disposed = [], requests = [], opened = [];
  const state = { revision: 0, tags: [{ id: 'red', name: '论文', color: '#FF3B30' }, { id: 'blue', name: '重要', color: '#0969DA' }], assignments: {}, appearance: 'tint', multiEnabled: false };
  let active = null, reads = 0, focused = 0;
  const cells = []; let cursor = 0;
  const React = {
    createElement: (type, props, ...children) => ({ type, props, children }),
    useSyncExternalStore: (_subscribe, getSnapshot) => getSnapshot(),
    useRef: value => ({ current: value }),
    useEffect() {},
    useId: () => ':r0:',
    useState(initial) {
      const i = cursor++;
      if (!(i in cells)) cells[i] = initial;
      return [cells[i], next => { cells[i] = typeof next === 'function' ? next(cells[i]) : next; }];
    },
  };
  const contextMenus = {
    active: { getSnapshot: () => active, subscribe: () => () => {} },
    open(target, point) { active = target; opened.push({ target, point }); },
    close() { active = null; }, notify() {},
    register(contribution) { menus.push(contribution); return () => disposed.push(contribution.target); },
  };
  let plugin;
  const docListeners = {};
  const doc = { body: {}, querySelectorAll: () => [], activeElement: null,
    addEventListener(type, fn, capture) { docListeners[type] = { fn, capture }; },
    removeEventListener(type, fn, capture) {
      assert.equal(capture === true, docListeners[type]?.capture === true, 'listener removal matches capture');
      assert.equal(fn, docListeners[type]?.fn, 'listener removal uses the registered callback');
      delete docListeners[type];
    } };
  vm.runInNewContext(readFileSync(new URL('../client.js', import.meta.url), 'utf8'), {
    window: { innerWidth: 1600, innerHeight: 1000,
      __ModuleLoader__: { load(spec) { plugin = spec.factory(name => name === 'react' ? React : { createPortal: (child, host) => ({ child, host }) }); } } },
    document: doc,
    sessionStorage: { getItem: () => null },
    fetch: async (_url, options) => {
      const command = options.body && JSON.parse(options.body);
      if (command) {
        requests.push(command);
        state.revision++;
        if (command.op === 'assign') {
          const current = state.assignments[command.sessionId] || [];
          state.assignments[command.sessionId] = command.enabled
            ? (state.multiEnabled === true ? [...new Set([...current, command.id])] : [command.id])
            : current.filter(id => id !== command.id);
        }
        if (command.op === 'multi') state.multiEnabled = command.enabled;
        if (command.op === 'clear') state.assignments[command.sessionId] = [];
      }
      return { ok: true, json: async () => structuredClone(state) };
    },
  });
  plugin.apply({
    slots: {
      inject(name, factory) { if (name !== 'sidebar.workspaces') factory(); },
      register(spec, component) { slots.push({ ...spec, component }); return () => {}; },
    },
    contextMenus,
    effect(callback) { effects.push(callback); },
  });
  // The final effect owns the browser DOM/polling; menu lifetimes need no DOM.
  const cleanups = effects.slice(0, -1).map(effect => effect());
  const direct = menus.find(menu => menu.target === NS), session = menus.find(menu => menu.target === 'session');
  const tagMenu = slots.find(slot => slot.name === 'contextMenu.content' && slot.key === NS);
  const load = () => {
    session.observe()[0].set(structuredClone(state));
    const ui = session.observe()[1];
    ui.set({ ...ui.getSnapshot(), loading: false });
  };
  const button = slots.find(slot => slot.name === 'sidebar.workspaces.session.row.action');
  const target = { sessionId: 'session-target', displayTitle: '目标会话' };
  const render = () => button.component(target);
  const event = () => ({
    stopPropagation() { reads++; },
    currentTarget: { focus(options) { assert.equal(options.preventScroll, true); focused++; },
      getBoundingClientRect: () => ({ left: 120, bottom: 240 }) },
  });
  return { slots, direct, session, tagMenu, button, target, render, event, requests, opened, contextMenus, load,
    resetCursor: () => { cursor = 0; },
    get document() { return doc; },
    get listeners() { return docListeners; },
    state, cleanups, disposed, get plugin() { return plugin; }, get reads() { return reads; }, get focused() { return focused; } };
}

test('hover tag button follows Pin at order 300 and uses native compact geometry', () => {
  const app = harness(), button = app.render();
  assert.equal(app.button.order, 300);
  assert.equal(app.button.id, NS);
  assert.equal(button.type, 'button');
  assert.equal(button.props['aria-label'], '标签');
  assert.equal(button.props['aria-haspopup'], 'menu');
  assert.equal(button.props['aria-expanded'], false);
  assert.equal(button.props['data-context-menu-trigger'], '');
  assert.equal(button.children[0].props.size, 14);
  const text = readFileSync(new URL('../client.js', import.meta.url), 'utf8');
  assert.match(text, /\.yxsl-row-action\{[^}]*width:24px;height:24px;margin:-4px/);
});

test('button captures its own session and opens the plugin-owned popup without row activation', () => {
  const app = harness(), button = app.render();
  button.props.onPointerDown(app.event());
  button.props.onDoubleClick(app.event());
  button.props.onClick(app.event());
  assert.equal(app.reads, 3);
  assert.equal(app.focused, 1);
  assert.deepEqual(JSON.parse(JSON.stringify(app.opened)), [{ target: { kind: NS, value: app.target }, point: { x: 120, y: 240 } }]);
  assert.equal(app.render().props['aria-expanded'], true);
  app.load();
  // The native menu has no selectable actions; the tag panel is the content slot.
  assert.deepEqual(Array.from(app.direct.resolve(app.target)), []);
  assert.ok(app.tagMenu, 'keyed tag panel is registered for the plugin target');
  app.contextMenus.close();
  assert.equal(app.render().props['aria-expanded'], false);
});

test('tag panel toggles multiple labels without dismissing the menu', async () => {
  const app = harness();
  app.load();
  let dismissed = 0;
  const renderPanel = () => app.tagMenu.component({ target: { kind: NS, value: app.target }, dismiss: () => { dismissed++; } });
  const buttons = node => node.children.flat(Infinity).filter(child => child?.type === 'button');
  const panel = renderPanel();
  assert.equal(panel.props.className.includes('yxsl-tagmenu'), true);
  const [tagButton] = buttons(panel);
  assert.equal(tagButton.props.role, 'menuitemcheckbox');
  assert.equal(tagButton.props.className, 'yxsl-tagmenuitem');
  assert.equal(tagButton.props['aria-checked'], false);
  await tagButton.props.onClick();
  assert.deepEqual(app.requests[0], { op: 'assign', sessionId: 'session-target', id: 'red', enabled: true });
  assert.equal(dismissed, 0, 'toggling a label must not dismiss the tag menu');
  const checked = buttons(renderPanel())[0];
  assert.equal(checked.props['aria-label'], '论文');
  assert.equal(checked.props['aria-checked'], true);
  await checked.props.onClick();
  assert.equal(app.requests[1].enabled, false);
  assert.equal(dismissed, 0);
  assert.equal(buttons(renderPanel()).some(button => button.props['aria-label'] === '清除此会话标签'), false);
  app.state.assignments['session-target'] = ['red'];
  app.load();
  const clearWhenTagged = buttons(renderPanel()).find(button => button.props['aria-label'] === '清除此会话标签');
  assert.ok(clearWhenTagged, 'clear control follows the tag list when the session is tagged');
  await clearWhenTagged.props.onClick();
  assert.deepEqual(app.requests.at(-1), { op: 'clear', sessionId: 'session-target' });
  assert.equal(buttons(renderPanel()).some(button => button.props['aria-label'] === '清除此会话标签'), false);
  assert.equal(clearWhenTagged.props.role, 'menuitem', 'clear is an action, not a checkable tag');
  assert.equal(clearWhenTagged.props['aria-checked'], undefined);
});

test('new-tag action closes popup, preserves target, and providers dispose on unload', () => {
  const app = harness();
  app.render().props.onClick(app.event());
  app.load();
  const panel = app.tagMenu.component({ target: { kind: NS, value: app.target }, dismiss() {} });
  const create = panel.children.flat(Infinity).find(child => child?.type === 'button' && child.children.some(grandchild => grandchild?.props?.className === 'yxsl-tagmenulabel' && grandchild.children?.[0] === '新建标签…'));
  create.props.onClick();
  assert.equal(app.render().props['aria-expanded'], false);
  const overlay = app.slots.find(slot => slot.name === 'shell.overlay');
  const modal = overlay.component().children[0].child.props.modal;
  assert.equal(modal.kind, 'create');
  assert.equal(modal.sessionId, app.target.sessionId);
  assert.equal(app.session.resolve(app.target)[0].afterContent, true);
  for (const cleanup of app.cleanups) cleanup();
  assert.deepEqual(app.disposed.sort(), [NS, 'session'].sort());
});

test('mouse outside the tag panel schedules a close; pointer input inside cancels it', () => {
  let plugin;
  vm.runInNewContext(readFileSync(new URL('../client.js', import.meta.url), 'utf8'), {
    window: { __ModuleLoader__: { load(spec) { plugin = spec.factory(() => ({})); } } },
  });
  const { autoDismissOnMouseLeave } = plugin;
  const surfaceListeners = {}, docListeners = {}, rootListeners = {};
  const record = listeners => ({
    addEventListener(type, fn, options) { listeners[type] = { fn, capture: options === true }; },
    removeEventListener(type, fn, options) {
      assert.equal(options === true, listeners[type]?.capture === true, 'removal matches the capture flag');
      delete listeners[type];
    },
  });
  const card = { id: 'card' }, outside = { id: 'outside' };
  const surface = { ...record(surfaceListeners), contains: node => node === card };
  const document = { ...record(docListeners), documentElement: record(rootListeners) };
  const pending = new Map();
  let nextTimer = 0;
  let disposed = 0;
  const timers = { set(fn) { pending.set(++nextTimer, fn); return nextTimer; }, clear(id) { pending.delete(id); } };
  const stop = autoDismissOnMouseLeave(surface, () => { disposed++; }, {
    delay: 200, timers, document,
  });
  assert.equal(docListeners.pointermove.capture, true, 'document pointer moves are observed before other handlers can stop them');
  docListeners.pointermove.fn({ pointerType: 'mouse', target: outside });
  assert.equal(pending.size, 1);
  docListeners.pointermove.fn({ pointerType: 'mouse', target: card });
  assert.equal(pending.size, 0, 'returning to the card cancels the pending dismissal');
  assert.equal(disposed, 0, 'returning to the card cancels the pending dismissal');
  docListeners.pointermove.fn({ pointerType: 'touch', target: outside });
  assert.equal(pending.size, 0, 'touch and pen movement do not close the panel');
  docListeners.pointermove.fn({ pointerType: 'mouse', target: outside });
  assert.equal(pending.size, 1);
  surfaceListeners.pointerdown.fn({ pointerType: 'touch', target: card });
  assert.equal(pending.size, 0, 'any pointer interaction inside the card cancels a pending close');
  surfaceListeners.pointerleave.fn({ pointerType: 'mouse' });
  assert.equal(pending.size, 1, 'leaving the card itself starts the close timer even without a later move');
  surfaceListeners.pointerenter.fn({ target: card });
  assert.equal(pending.size, 0, 're-entering the card cancels it');
  rootListeners.pointerleave.fn({ pointerType: 'mouse' });
  assert.equal(pending.size, 1, 'leaving the window also closes the panel');
  rootListeners.pointerleave.fn({ pointerType: 'touch' });
  assert.equal(pending.size, 1, 'touch leave is ignored');
  docListeners.pointermove.fn({ pointerType: 'mouse', target: outside });
  assert.equal(pending.size, 1, 'a second outside move keeps the existing timer');
  assert.equal(rootListeners.pointerleave.capture, true);
  [...pending.values()][0]();
  assert.equal(disposed, 1);
  stop();
  assert.deepEqual([Object.keys(surfaceListeners), Object.keys(docListeners), Object.keys(rootListeners)], [[], [], []]);
});

test('tag panel travel corridor covers diagonal movement from the trigger to the panel', () => {
  let plugin;
  vm.runInNewContext(readFileSync(new URL('../client.js', import.meta.url), 'utf8'), {
    window: { __ModuleLoader__: { load(spec) { plugin = spec.factory(() => ({})); } } },
  });
  const { pointerInCorridor } = plugin;
  const anchor = { left: 120, right: 144, top: 230, bottom: 254 };
  const surface = { left: 120, right: 360, top: 258, bottom: 500 };
  const origin = { x: 132, y: 242 };
  assert.equal(pointerInCorridor({ x: 132, y: 242 }, anchor, surface, origin), true, 'on the trigger');
  assert.equal(pointerInCorridor({ x: 132, y: 256 }, anchor, surface, origin), true, 'straight down across the gap');
  assert.equal(pointerInCorridor({ x: 200, y: 256 }, anchor, surface, origin), true, 'diagonal toward the panel');
  assert.equal(pointerInCorridor({ x: 200, y: 300 }, anchor, surface, origin), true, 'inside the panel');
  assert.equal(pointerInCorridor({ x: 60, y: 250 }, anchor, surface, origin), false, 'moving left away');
  assert.equal(pointerInCorridor({ x: 420, y: 256 }, anchor, surface, origin), false, 'moving right beyond the panel');
  assert.equal(pointerInCorridor({ x: 132, y: 180 }, anchor, surface, origin), false, 'moving up away');
  const row = { left: 300, right: 560, top: 640, bottom: 674 };
  const panel = { left: 564, right: 780, top: 640, bottom: 900 };
  const rowOrigin = { x: 450, y: 657 };
  assert.equal(pointerInCorridor({ x: 500, y: 690 }, row, panel, rowOrigin), true,
    'diagonal path across the sibling row toward a right-side submenu');
  assert.equal(pointerInCorridor({ x: 520, y: 675 }, row, panel, rowOrigin), true);
  assert.equal(pointerInCorridor({ x: 350, y: 850 }, row, panel, rowOrigin), false, 'far below the parent row');
  const leftPanel = { left: 100, right: 296, top: 640, bottom: 900 };
  assert.equal(pointerInCorridor({ x: 280, y: 690 }, row, leftPanel, { x: 300, y: 657 }), true,
    'left-side submenu fallback');
});

test('tag popup stays open while the pointer crosses from the trigger into the panel', () => {
  let plugin;
  vm.runInNewContext(readFileSync(new URL('../client.js', import.meta.url), 'utf8'), {
    window: { __ModuleLoader__: { load(spec) { plugin = spec.factory(() => ({})); } } },
  });
  const { autoDismissOnMouseLeave } = plugin;
  const surfaceListeners = {}, docListeners = {}, rootListeners = {};
  const record = listeners => ({
    addEventListener(type, fn, options) { listeners[type] = { fn, capture: options === true }; },
    removeEventListener(type, fn, options) {
      assert.equal(options === true, listeners[type]?.capture === true, 'removal matches the capture flag');
      delete listeners[type];
    },
  });
  const card = { id: 'card', getBoundingClientRect: () => ({ left: 120, right: 360, top: 258, bottom: 500 }) };
  const cardChild = { id: 'card-child' };
  card.contains = node => node === card || node === cardChild;
  const icon = { id: 'icon' };
  const anchor = {
    id: 'anchor', isConnected: true,
    contains: node => node === icon || node === anchor,
    getBoundingClientRect: () => ({ left: 120, right: 144, top: 230, bottom: 254 }),
  };
  const outside = { id: 'outside' };
  const surface = { ...record(surfaceListeners), contains: card.contains, getBoundingClientRect: card.getBoundingClientRect };
  const document = { ...record(docListeners), documentElement: record(rootListeners), querySelector: () => null };
  const pending = new Map();
  const delays = [];
  let nextTimer = 0, disposed = 0;
  const timers = {
    set(fn, ms) {
      delays.push(ms);
      const id = ++nextTimer;
      pending.set(id, () => { pending.delete(id); fn(); });
      return id;
    },
    clear(id) { pending.delete(id); },
  };
  const stop = autoDismissOnMouseLeave(surface, () => { disposed++; }, { timers, document, anchor });
  docListeners.pointermove.fn({ pointerType: 'mouse', target: icon, clientX: 132, clientY: 242 });
  docListeners.pointermove.fn({ pointerType: 'mouse', target: icon, clientX: 134, clientY: 244 });
  assert.equal(pending.size, 0, 'the trigger itself is part of the safe region');
  docListeners.pointermove.fn({ pointerType: 'mouse', target: outside, clientX: 150, clientY: 256 });
  assert.equal(pending.size, 0, 'the corridor between the trigger and the panel stays safe');
  docListeners.pointermove.fn({ pointerType: 'mouse', target: cardChild, clientX: 200, clientY: 280 });
  assert.equal(pending.size, 0);
  docListeners.pointermove.fn({ pointerType: 'mouse', target: outside, clientX: 60, clientY: 250 });
  assert.equal(pending.size, 1);
  assert.equal(delays.at(-1), 300, 'the default grace is 300ms');
  docListeners.pointermove.fn({ pointerType: 'mouse', target: cardChild, clientX: 200, clientY: 280 });
  assert.equal(pending.size, 0, 'returning to the panel cancels the close');
  docListeners.pointermove.fn({ pointerType: 'mouse', target: outside, clientX: 60, clientY: 250 });
  assert.equal(pending.size, 1);
  surfaceListeners.pointerleave.fn({ pointerType: 'mouse', relatedTarget: icon });
  assert.equal(pending.size, 0, 'leaving the panel toward the trigger cancels');
  docListeners.pointermove.fn({ pointerType: 'mouse', target: icon, clientX: 132, clientY: 242 });
  anchor.isConnected = false;
  docListeners.pointermove.fn({ pointerType: 'mouse', target: outside, clientX: 150, clientY: 256 });
  assert.equal(pending.size, 0, 'cached trigger geometry keeps the corridor safe after the hover strip detaches');
  docListeners.pointermove.fn({ pointerType: 'mouse', target: outside, clientX: 60, clientY: 250 });
  docListeners.pointermove.fn({ pointerType: 'mouse', target: outside, clientX: 40, clientY: 250 });
  assert.equal(pending.size, 1, 'additional outside movement does not restart the grace timer');
  [...pending.values()][0]();
  assert.equal(disposed, 1);
  stop();
  assert.deepEqual([Object.keys(surfaceListeners), Object.keys(docListeners), Object.keys(rootListeners)], [[], [], []]);
});

test('tag submenu state requires our expanded Labels row and a side panel', () => {
  let plugin;
  vm.runInNewContext(readFileSync(new URL('../client.js', import.meta.url), 'utf8'), {
    window: { __ModuleLoader__: { load(spec) { plugin = spec.factory(() => ({})); } } },
  });
  const { tagSubmenuState } = plugin;
  const row = { textContent: '标签', closest: selector => selector === '[data-context-menu]' ? card : null };
  const card = { contains: node => node === row };
  const side = { id: 'side', getAttribute: name => name === 'data-submenu-layout' ? 'side' : null };
  const page = { id: 'page', getAttribute: name => name === 'data-submenu-layout' ? 'page' : null };
  const doc = { querySelector: () => row, querySelectorAll: () => [side] };
  let found = tagSubmenuState(doc);
  assert.equal(found.row, row);
  assert.equal(found.card, card);
  assert.equal(found.panel, side);
  doc.querySelectorAll = () => [page];
  assert.equal(tagSubmenuState(doc), null, 'single-panel page mode keeps native behavior');
  doc.querySelectorAll = () => [side];
  row.textContent = '其他';
  assert.equal(tagSubmenuState(doc), null, 'a foreign expanded row is left alone');
  row.textContent = 'Labels';
  const outsideCard = { contains: () => false };
  assert.equal(tagSubmenuState({ querySelector: () => row, querySelectorAll: () => [side] }) !== null, true);
  row.closest = selector => selector === '[data-context-menu]' ? outsideCard : null;
  assert.equal(tagSubmenuState(doc), null, 'a row outside its context menu card is ignored');
});

test('tag submenu hover guard keeps the child open across sibling rows until the pointer leaves', () => {
  let plugin;
  vm.runInNewContext(readFileSync(new URL('../client.js', import.meta.url), 'utf8'), {
    window: { __ModuleLoader__: { load(spec) { plugin = spec.factory(() => ({})); } } },
  });
  const { guardTagSubmenuHover } = plugin;
  const listeners = {}, rootListeners = {};
  const record = map => ({
    addEventListener(type, fn, capture) { map[type] = { fn, capture: capture === true }; },
    removeEventListener(type, fn, capture) {
      assert.equal(map[type]?.fn, fn, 'removal uses the registered callback');
      assert.equal(capture === true, map[type]?.capture === true, 'removal matches the capture flag');
      delete map[type];
    },
  });
  const rowRect = { left: 300, right: 560, top: 640, bottom: 674 };
  const panelRect = { left: 564, right: 780, top: 640, bottom: 900 };
  let layout = 'side', open = true, dispatched = [];
  const panelTarget = { id: 'panel-target' };
  const labelTarget = {
    id: 'labels-text',
    closest(selector) {
      if (selector === 'button[role="menuitem"][aria-haspopup="menu"]') return row;
      if (selector.includes('[data-context-menu]')) return row;
      return null;
    },
  };
  const otherRow = {
    id: 'other-row', hasAttribute: () => false, getAttribute: () => null,
    getBoundingClientRect: () => ({ left: 300, right: 560, top: 674, bottom: 708 }),
    dispatchEvent(event) { dispatched.push(event); },
    closest(selector) {
      if (selector === 'button[role="menuitem"][aria-haspopup="menu"]') return null;
      return selector.includes('[data-context-menu]') ? card : null;
    },
  };
  const row = {
    id: 'labels-row', textContent: '标签', isConnected: true,
    hasAttribute: name => name === 'aria-haspopup',
    getAttribute: name => name === 'aria-expanded' ? 'true' : null,
    getBoundingClientRect: () => rowRect,
    contains: node => node === row || node === labelTarget,
    closest(selector) {
      if (selector === 'button[role="menuitem"][aria-haspopup="menu"]') return row;
      if (selector.includes('[data-context-menu]')) return card;
      return null;
    },
  };
  const panel = {
    id: 'submenu', isConnected: true,
    getAttribute: name => name === 'data-submenu-layout' ? layout : null,
    getBoundingClientRect: () => panelRect,
    contains: node => node === panel || node === panelTarget,
  };
  const card = {
    id: 'parent-card', isConnected: true,
    contains: node => node === row || node === labelTarget || node === otherRow,
    querySelectorAll: selector => selector === 'button[role="menuitem"]' ? [row, otherRow] : [],
  };
  const labelLeaveTarget = labelTarget;
  panelTarget.closest = selector => {
    if (selector.includes('[role="menu"]')) return panel;
    if (selector === 'button[role="menuitem"][aria-haspopup="menu"]') return null;
    return null;
  };
  const outside = { closest: () => null };
  const document = {
    ...record(listeners),
    documentElement: record(rootListeners),
    querySelector: selector => open ? row : null,
    querySelectorAll: selector => open ? [panel] : [],
    defaultView: {
      PointerEvent: class {
        constructor(type, init) { this.type = type; Object.assign(this, init); }
      },
    },
  };
  const pending = new Map();
  const delays = [];
  let nextTimer = 0;
  const timers = {
    set(fn, ms) {
      delays.push(ms);
      const id = ++nextTimer;
      pending.set(id, () => { pending.delete(id); fn(); });
      return id;
    },
    clear(id) { pending.delete(id); },
  };
  const stop = guardTagSubmenuHover(document, { timers });
  assert.equal(listeners.pointermove.capture, true);
  assert.equal(listeners.pointerover.capture, true);
  assert.equal(listeners.pointerout.capture, true);
  assert.equal(rootListeners.pointerleave.capture, true);
  document.querySelector; // keep the document helper visible
  listeners.pointerover.fn({ pointerType: 'mouse', target: labelTarget, clientX: 450, clientY: 657 });
  const leave = { pointerType: 'mouse', target: labelLeaveTarget, relatedTarget: otherRow, clientX: 450, clientY: 675, stopPropagation() { this.stopped = true; } };
  listeners.pointerout.fn(leave);
  assert.equal(leave.stopped, true, 'leaving the Labels row toward a sibling row does not arm native collapse');
  const clear = { pointerType: 'mouse', target: otherRow, clientX: 450, clientY: 690, stopPropagation() { this.stopped = true; } };
  listeners.pointerover.fn(clear);
  assert.equal(clear.stopped, true, 'crossing the sibling clear row does not collapse the submenu');
  listeners.pointermove.fn({ pointerType: 'mouse', target: otherRow, clientX: 500, clientY: 690 });
  assert.equal(pending.size, 0, 'diagonal travel through the sibling row stays inside the corridor');
  const panelLeave = { pointerType: 'mouse', target: panelTarget, relatedTarget: otherRow, stopPropagation() { this.stopped = true; } };
  listeners.pointerout.fn(panelLeave);
  assert.equal(panelLeave.stopped, true, 'leaving the submenu panel is managed by the guard');
  listeners.pointermove.fn({ pointerType: 'mouse', target: outside, clientX: 100, clientY: 400 });
  assert.equal(pending.size, 1);
  assert.equal(delays.at(-1), 300, 'the guard uses a 300ms grace');
  listeners.pointermove.fn({ pointerType: 'mouse', target: outside, clientX: 90, clientY: 380 });
  assert.equal(pending.size, 1, 'additional outside movement does not restart the grace timer');
  listeners.pointermove.fn({ pointerType: 'mouse', target: panelTarget, clientX: 600, clientY: 700 });
  assert.equal(pending.size, 0, 'returning to the submenu cancels the pending collapse');
  listeners.pointermove.fn({ pointerType: 'mouse', target: outside, clientX: 100, clientY: 400 });
  assert.equal(pending.size, 1);
  [...pending.values()][0]();
  assert.equal(dispatched.length, 1);
  assert.equal(dispatched[0].type, 'pointerover');
  assert.equal(dispatched[0].bubbles, true);
  assert.equal(dispatched[0].pointerType, 'mouse');
  assert.equal(dispatched[0].relatedTarget, panel, 'the collapse event targets a sibling row through native collapseFrom');
  listeners.pointermove.fn({ pointerType: 'mouse', target: outside, clientX: 100, clientY: 400 });
  assert.equal(pending.size, 0, 'no hover tracking remains once the submenu state is reset');
  const keyboardOver = { pointerType: 'mouse', target: otherRow, clientX: 100, clientY: 400, stopPropagation() { this.stopped = true; } };
  listeners.pointerover.fn(keyboardOver);
  assert.equal(keyboardOver.stopped, undefined, 'a keyboard-opened submenu keeps native pointer collapse until hovered');
  listeners.pointermove.fn({ pointerType: 'mouse', target: outside, clientX: 100, clientY: 400 });
  assert.equal(pending.size, 0, 'pointer movement before engaging the Labels row never closes a keyboard-opened submenu');
  listeners.pointerover.fn({ pointerType: 'mouse', target: labelTarget, clientX: 450, clientY: 657 });
  layout = 'page';
  const pageOver = { pointerType: 'mouse', target: otherRow, clientX: 450, clientY: 690, stopPropagation() { this.stopped = true; } };
  listeners.pointerover.fn(pageOver);
  assert.equal(pageOver.stopped, undefined, 'single-panel page layout keeps native interaction');
  stop();
  assert.deepEqual([Object.keys(listeners), Object.keys(rootListeners)], [[], []]);
});

test('Tab moves focus inside the tag panel instead of toggling the row', () => {
  let plugin;
  vm.runInNewContext(readFileSync(new URL('../client.js', import.meta.url), 'utf8'), {
    window: { __ModuleLoader__: { load(spec) { plugin = spec.factory(() => ({})); } } },
  });
  const { handleTagMenuTab } = plugin;
  const focused = [];
  const make = id => ({ id, focus() { focused.push(this.id); } });
  const rows = [make('tag-1'), make('tag-2'), make('create')];
  const root = { querySelectorAll: () => rows };
  const document = { activeElement: rows[0] };
  const event = { key: 'Tab', shiftKey: false, preventDefault() { this.prevented = true; }, stopPropagation() { this.stopped = true; } };
  assert.equal(handleTagMenuTab(event, root, document), true);
  assert.equal(event.prevented, true);
  assert.equal(event.stopped, true);
  assert.equal(focused.at(-1), 'tag-2');
  document.activeElement = rows[0];
  handleTagMenuTab({ ...event, shiftKey: true, preventDefault() {}, stopPropagation() {} }, root, document);
  assert.equal(focused.at(-1), 'create', 'Shift+Tab wraps to the last action');
  assert.equal(handleTagMenuTab({ key: 'ArrowDown' }, root, document), false, 'other keys stay with the native menu');
  assert.equal(handleTagMenuTab({ key: 'Tab', shiftKey: false, preventDefault() {}, stopPropagation() {} }, { querySelectorAll: () => [] }, document), false, 'nothing to focus leaves the event alone');
});

test('session menu adds a top-level clear action only when the session is tagged', async () => {
  const app = harness();
  app.load();
  assert.equal(app.session.resolve(app.target).some(action => action.id === 'clear'), false);
  app.state.assignments['session-target'] = ['red'];
  app.load();
  const actions = app.session.resolve(app.target);
  assert.equal(actions[0].id, 'tags');
  const clear = actions.find(action => action.id === 'clear');
  assert.equal(clear.afterContent, true);
  assert.equal(clear.label, '清除此会话标签');
  assert.deepEqual(JSON.parse(JSON.stringify(clear.icon)), { key: `${NS}.clear` });
  await clear.run();
  assert.deepEqual(app.requests.at(-1), { op: 'clear', sessionId: 'session-target' });
  assert.equal(app.session.resolve(app.target).some(action => action.id === 'clear'), false);
});

test('session menu 标签 row is a native submenu with tag toggles, create, and clear actions', async () => {
  const app = harness();
  app.load();
  const actions = app.session.resolve(app.target);
  const tags = actions.find(action => action.id === 'tags');
  assert.equal(tags.label, '标签');
  assert.equal(tags.afterContent, true);
  assert.equal(tags.run, undefined, 'the row has no click-to-open custom panel anymore');
  assert.deepEqual(Array.from(tags.children, child => child.label), ['论文', '重要', '新建标签…']);
  const [paper] = tags.children;
  assert.equal(paper.icon.key, `${NS}.color`);
  assert.equal(paper.icon.src, '#FF3B30');
  await paper.run();
  assert.deepEqual(app.requests.at(-1), { op: 'assign', sessionId: 'session-target', id: 'red', enabled: true });
  const next = app.session.resolve(app.target).find(action => action.id === 'tags');
  assert.deepEqual(Array.from(next.children, child => child.label), ['✓  论文', '重要', '新建标签…', '清除此会话标签']);
  await next.children[0].run();
  assert.deepEqual(app.requests.at(-1), { op: 'assign', sessionId: 'session-target', id: 'red', enabled: false });
  const cleared = app.session.resolve(app.target).find(action => action.id === 'tags');
  assert.deepEqual(Array.from(cleared.children, child => child.label), ['论文', '重要', '新建标签…']);
  app.state.assignments['session-target'] = ['red'];
  app.load();
  const tagged = app.session.resolve(app.target).find(action => action.id === 'tags');
  assert.deepEqual(Array.from(tagged.children, child => child.label), ['✓  论文', '重要', '新建标签…', '清除此会话标签']);
  const create = tagged.children.find(child => child.label === '新建标签…');
  assert.deepEqual(JSON.parse(JSON.stringify(create.icon)), { key: `${NS}.plus` },
    'the create row uses the same icon column as the tag icons');
  assert.ok(app.slots.some(slot => slot.name === 'contextMenu.icon' && slot.key === `${NS}.plus`),
    'the plus icon is registered for the create row');
  create.run();
  assert.equal(app.contextMenus.active.getSnapshot(), null, 'creating opens the modal after closing the native menu');
  const overlay = app.slots.find(slot => slot.name === 'shell.overlay');
  assert.equal(overlay.component().children[0].child.props.modal.kind, 'create');
});

test('tag submenu rows stay enabled while a tag write is pending', () => {
  const app = harness();
  app.load();
  const ui = app.session.observe()[1];
  ui.set({ ...ui.getSnapshot(), pending: true });
  const actions = app.session.resolve(app.target);
  const tags = actions.find(action => action.id === 'tags');
  for (const child of tags.children.filter(child => child.id.startsWith('tag-'))) {
    assert.notEqual(child.disabled, true,
      'a pending write must not disable the clicked tag row, or the native menu loses focus and collapses the submenu');
  }
  assert.equal(tags.children.find(child => child.id === 'create').disabled, true,
    'creating is still disabled while a write is pending');
});

test('tag submenu clicks toggle labels without letting the native menu dismiss', async () => {
  const app = harness();
  app.load();
  app.contextMenus.open({ kind: 'session', value: app.target }, { x: 0, y: 0 });
  const labelsFor = (assigned, withClear) => [
    ...app.state.tags.map(tag => `${assigned.includes(tag.id) ? '✓  ' : ''}${tag.name}`),
    '新建标签…',
    ...(withClear ? ['清除此会话标签'] : []),
  ];
  const makeDom = labels => {
    const buttons = labels.map(label => ({
      textContent: label, getAttribute: () => null, hasAttribute: () => false, focus() { this.focused = true; },
    }));
    const panel = {
      hasAttribute: () => false,
      closest: () => null,
      querySelectorAll: () => buttons,
      querySelector: () => buttons[0],
    };
    for (const button of buttons) {
      button.closest = selector => selector === 'button[role="menuitem"]' ? button : selector === '[role="menu"]' ? panel : null;
    }
    const card = { contains: node => node === parent, querySelectorAll: () => [parent] };
    const parent = {
      textContent: '标签', getAttribute: () => null,
      closest: selector => selector === '[data-context-menu]' ? card : null,
    };
    app.document.querySelectorAll = () => [parent];
    const click = index => {
      const event = { target: buttons[index], preventDefault() { this.prevented = true; }, stopPropagation() { this.stopped = true; } };
      app.listeners.click.fn(event);
      return event;
    };
    return { buttons, click };
  };
  const current = () => {
    const assigned = app.state.assignments['session-target'] || [];
    return makeDom(labelsFor(assigned, assigned.length > 0));
  };
  let dom = current();
  let event = dom.click(0);
  await new Promise(resolve => setTimeout(resolve, 0));
  assert.equal(event.prevented, true, 'the tag row click is intercepted at the document capture phase');
  assert.equal(event.stopped, true, 'React never sees the click that would select and dismiss the native menu');
  assert.deepEqual(app.requests.at(-1), { op: 'assign', sessionId: 'session-target', id: 'red', enabled: true });
  assert.equal(app.contextMenus.active.getSnapshot().kind, 'session', 'the top-level session menu stays open');
  dom = current();
  event = dom.click(0);
  await new Promise(resolve => setTimeout(resolve, 0));
  assert.deepEqual(app.requests.at(-1), { op: 'assign', sessionId: 'session-target', id: 'red', enabled: false });
  dom = current();
  event = dom.click(0);
  await new Promise(resolve => setTimeout(resolve, 0));
  assert.deepEqual(app.requests.at(-1), { op: 'assign', sessionId: 'session-target', id: 'red', enabled: true },
    'each click toggles from the latest saved state');
  dom = current();
  const create = dom.click(2);
  assert.equal(create.prevented, undefined, '新建标签… keeps the native action and its dismissal');
  const clear = dom.click(3);
  assert.equal(clear.prevented, true, 'the submenu clear row is intercepted like a tag row');
  assert.equal(clear.stopped, true);
  assert.equal(dom.buttons[0].focused, true, 'focus stays on a remaining submenu row before the clear row unmounts');
  await new Promise(resolve => setTimeout(resolve, 0));
  assert.deepEqual(app.requests.at(-1), { op: 'clear', sessionId: 'session-target' });
  assert.equal(app.contextMenus.active.getSnapshot().kind, 'session', 'clearing tags keeps the menu and submenu open');
  const foreign = makeDom(['别的标签', '新建标签…']);
  assert.equal(foreign.click(0).prevented, undefined, 'a foreign 标签 submenu is not intercepted');
});

test('tag submenu intent requires an exact snapshot of our own rows', () => {
  let plugin;
  vm.runInNewContext(readFileSync(new URL('../client.js', import.meta.url), 'utf8'), {
    window: { __ModuleLoader__: { load(spec) { plugin = spec.factory(() => ({})); } } },
  });
  const { tagSubmenuIntent } = plugin;
  const state = { tags: [{ id: 'red', name: '论文' }, { id: 'blue', name: '重要' }], assignments: { s1: ['red'] } };
  const ok = tagSubmenuIntent({ index: 0, labels: ['✓  论文', '重要', '新建标签…', '清除此会话标签'] }, state, 's1');
  assert.deepEqual(JSON.parse(JSON.stringify(ok)), { kind: 'tag', id: 'red', name: '论文' });
  assert.deepEqual(JSON.parse(JSON.stringify(tagSubmenuIntent({ index: 3, labels: ['✓  论文', '重要', '新建标签…', '清除此会话标签'] }, state, 's1'))), { kind: 'clear' });
  assert.equal(tagSubmenuIntent({ index: 3, labels: ['✓  论文', '重要', '新建标签…'] }, state, 's1'), null,
    'a clear row without a matching snapshot is not intercepted');
  assert.equal(tagSubmenuIntent({ index: 0, labels: ['论文', '重要', '新建标签…', '清除此会话标签'] }, state, 's1'), null,
    'check marks are part of the snapshot');
  assert.equal(tagSubmenuIntent({ index: 2, labels: ['✓  论文', '重要', '新建标签…', '清除此会话标签'] }, state, 's1'), null,
    'the create row stays native');
  assert.equal(tagSubmenuIntent({ index: 1, labels: ['✓  论文', '新建标签…', '清除此会话标签'] }, state, 's1'), null,
    'a missing or reordered row refuses the interception');
  assert.equal(tagSubmenuIntent({ index: 1, labels: ['✓  论文', '其他', '新建标签…', '清除此会话标签'] }, state, 's1'), null);
  assert.equal(tagSubmenuIntent({ index: 0, labels: ['论文', '重要', '新建标签…'] }, state, 's1'), null,
    'a submenu without the native check prefix is not ours');
});

test('tag submenu click detection ignores context menu parents and back rows', () => {
  let plugin;
  vm.runInNewContext(readFileSync(new URL('../client.js', import.meta.url), 'utf8'), {
    window: { __ModuleLoader__: { load(spec) { plugin = spec.factory(() => ({})); } } },
  });
  const { tagSubmenuClick } = plugin;
  const make = (panelHasContext, back) => {
    const button = {
      textContent: '论文', getAttribute: () => null,
      hasAttribute: name => back && name === 'data-menu-back',
      closest: selector => selector === 'button[role="menuitem"]' ? button : selector === '[role="menu"]' ? panel : null,
    };
    const panel = { hasAttribute: name => panelHasContext && name === 'data-context-menu', querySelectorAll: () => [button] };
    return { target: button };
  };
  const doc = { querySelectorAll: () => [] };
  assert.equal(tagSubmenuClick(doc, make(true, false)), null, 'the top-level context menu is not a submenu');
  assert.equal(tagSubmenuClick(doc, make(false, true)), null, 'the single-panel back row is not a label row');
  assert.equal(tagSubmenuClick(doc, { target: { closest: () => null } }), null);
});

test('tag panel width follows its content within the native menu bounds', () => {
  const css = readFileSync(new URL('../client.js', import.meta.url), 'utf8');
  assert.match(css, /\.yxsl-tagmenu\{[^}]*width:max-content/);
  assert.match(css, /\.yxsl-tagmenu\{[^}]*min-width:min\(136px/);
  assert.match(css, /\.yxsl-tagmenu\{[^}]*max-width:min\(352px/);
  assert.doesNotMatch(css, /\.yxsl-tagmenu\{[^}]*width:240px/);
});

test('session clear action uses a registered horizontal strike-through tag icon', () => {
  const app = harness();
  app.state.assignments['session-target'] = ['red'];
  app.load();
  const topLevel = app.session.resolve(app.target).find(action => action.id === 'clear');
  const icon = app.slots.find(slot => slot.name === 'contextMenu.icon' && slot.key === `${NS}.clear`);
  assert.ok(icon, 'strike-through tag icon is registered under the action key');
  assert.deepEqual(JSON.parse(JSON.stringify(topLevel.icon)), { key: `${NS}.clear` });
  const tree = icon.component({ size: 16, color: 'currentColor' });
  assert.equal(tree.type, 'svg');
  assert.equal(tree.props.viewBox, '0 0 24 24');
  assert.equal(tree.props['aria-hidden'], true);
  // Mask leaves a gap around the horizontal strike; the visible stroke repeats it.
  const [defs, body, stroke] = tree.children;
  const mask = defs.children[0];
  assert.match(mask.props.id, /^yxsl-off-/);
  assert.equal(mask.props.maskUnits, 'userSpaceOnUse');
  assert.equal(body.props.mask, `url(#${mask.props.id})`);
  assert.equal(stroke.props.d, 'M1.5 12H22.5');
  assert.equal(mask.children[1].props.d, 'M1.5 12H22.5');
});

test('settings offers a default-label switch and tag selector', async () => {
  const app = harness();
  app.state.defaultTagId = 'red';
  app.load();
  const settings = app.slots.find(slot => slot.name === 'settings.section');
  const nodes = [];
  const walk = node => {
    if (!node || typeof node !== 'object') return;
    nodes.push(node);
    for (const child of [node.children].flat(Infinity)) walk(child);
  };
  walk(settings.component({}));
  const multi = nodes.find(node => node.type === 'input' && node.props?.type === 'checkbox'
    && node.props?.['aria-label'] === '允许同一会话使用多个标签');
  assert.ok(multi, 'multi-tag switch is rendered');
  assert.equal(multi.props.checked, false);
  await multi.props.onChange({ target: { checked: true } });
  assert.deepEqual(app.requests[0], { op: 'multi', enabled: true });

  const toggle = nodes.find(node => node.type === 'input' && node.props?.type === 'checkbox'
    && node.props?.['aria-label'] === '新建会话时自动打上默认标签');
  assert.ok(toggle, 'default-label switch is rendered');
  assert.equal(toggle.props.checked, false);
  await toggle.props.onChange({ target: { checked: true } });
  assert.deepEqual(app.requests[1], { op: 'default', enabled: true });

  const select = nodes.find(node => node.type === 'select' && node.props?.['aria-label'] === '新会话默认标签');
  assert.ok(select, 'default-label selector is rendered');
  assert.equal(select.props.value, 'red');
  app.state.defaultEnabled = true;
  app.load();
  await select.props.onChange({ target: { value: 'red' } });
  assert.deepEqual(app.requests[2], { op: 'default', tagId: 'red' });
});

test('settings offers a per-tag cleanup for deleted and archived associations', async () => {
  const app = harness();
  app.load();
  const settings = app.slots.find(slot => slot.name === 'settings.section');
  const nodes = [];
  const walk = node => {
    if (!node || typeof node !== 'object') return;
    nodes.push(node);
    for (const child of [node.children].flat(Infinity)) walk(child);
  };
  walk(settings.component({}));
  const clean = nodes.find(node => node.type === 'button' && node.props?.['aria-label'] === '清理论文在已删除和已归档会话上的关联');
  assert.ok(clean, 'per-tag cleanup is rendered');
  assert.equal(clean.props.disabled, true);
  app.state.assignments['session-gone'] = ['red'];
  app.load();
  const fresh = [];
  const collect = node => {
    if (!node || typeof node !== 'object') return;
    fresh.push(node);
    for (const child of [node.children].flat(Infinity)) collect(child);
  };
  collect(settings.component({}));
  const enabled = fresh.find(node => node.type === 'button' && node.props?.['aria-label'] === '清理论文在已删除和已归档会话上的关联');
  assert.equal(enabled.props.disabled, false);
  await enabled.props.onClick();
  assert.deepEqual(app.requests.at(-1), { op: 'prune', id: 'red' });
});

test('plugin registers zh/en dictionaries and follows locale switches', () => {
  const app = harness();
  // harness() has no ctx.locale, so the fallback locale is zh.
  let plugin;
  const slots = [], menus = [];
  const subscribers = new Set();
  const localeSnapshot = { active: 'en', revision: 0, locales: [] };
  vm.runInNewContext(readFileSync(new URL('../client.js', import.meta.url), 'utf8'), {
    window: { __ModuleLoader__: { load: spec => { plugin = spec.factory(() => ({
      createElement: (type, props, ...children) => ({ type, props, children }),
      useSyncExternalStore: (_s, getSnapshot) => getSnapshot(),
      useRef: v => ({ current: v }), useEffect() {}, useId: () => ':r0:', useState: v => [v, () => {}],
    })); } } },
    document: { body: {}, querySelectorAll: () => [], addEventListener() {}, removeEventListener() {} },
    sessionStorage: { getItem: () => null }, fetch: async () => ({ ok: true, json: async () => structuredClone(app.state) }),
  });
  const dictionaries = [];
  const effects = [];
  plugin.apply({
    slots: { inject(name, factory) { if (name !== 'sidebar.workspaces') factory(); }, register(spec) { slots.push(spec); return () => {}; } },
    contextMenus: { active: { getSnapshot: () => null, subscribe: () => () => {} }, register() { return () => {}; }, close() {}, notify() {} },
    effect(fn) { effects.push(fn); },
    locale: {
      getSnapshot: () => localeSnapshot,
      subscribe(fn) { subscribers.add(fn); return () => subscribers.delete(fn); },
      register(ns, dicts) { dictionaries.push([ns, dicts]); return () => {}; },
    },
  });
  for (const effect of effects.slice(0, -1)) effect();
  const settings = slots.find(slot => slot.name === 'settings.section');
  assert.equal(typeof settings.label, 'function');
  assert.equal(settings.label(), 'Session labels');
  assert.equal(dictionaries.length, 1);
  assert.equal(dictionaries[0][0], 'dsh-session-labels');
  assert.ok(dictionaries[0][1].zh['settings.multi'] && dictionaries[0][1].en['settings.multi']);
  localeSnapshot.active = 'zh'; localeSnapshot.revision = 1; for (const fn of subscribers) fn();
  assert.equal(settings.label(), '会话标签');
});

test('restore defaults requires two confirmations and sends a reset command', async () => {
  const app = harness();
  app.load();
  const settings = app.slots.find(slot => slot.name === 'settings.section');
  const walk = node => {
    if (!node || typeof node !== 'object') return [];
    return [node, ...[node.children].flat(Infinity).flatMap(walk)];
  };
  app.resetCursor();
  const button = walk(settings.component({})).find(node => node.type === 'button'
    && node.props?.className === 'yxsl-btn yxsl-danger' && node.children?.[0] === '恢复初始配置');
  assert.ok(button, 'restore button is rendered');
  app.resetCursor();
  button.props.onClick();
  const overlay = app.slots.find(slot => slot.name === 'shell.overlay');
  const portal = overlay.component().children[0];
  assert.equal(portal.child.props.modal.kind, 'reset');
  app.resetCursor();
  const modal = portal.child.type({ modal: portal.child.props.modal });
  let buttons = walk(modal).filter(node => node.type === 'button');
  assert.ok(buttons.some(node => node.children?.[0] === '继续'), 'first confirmation step is shown');
  const continueButton = buttons.find(node => node.children?.[0] === '继续');
  continueButton.props.onClick();
  assert.equal(app.requests.length, 0, 'first confirmation never writes');
  // Re-render: the next stage shows the destructive confirm button.
  app.resetCursor();
  const modal2 = portal.child.type({ modal: portal.child.props.modal });
  buttons = walk(modal2).filter(node => node.type === 'button');
  const confirm = buttons.find(node => node.children?.[0] === '确认重置');
  assert.ok(confirm, 'second confirmation step is shown');
  await confirm.props.onClick();
  assert.deepEqual(app.requests.at(-1), { op: 'reset' });
});
