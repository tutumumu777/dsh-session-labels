import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const NS = 'youxia-session-labels';
function harness() {
  const slots = [], menus = [], effects = [], disposed = [], requests = [], opened = [];
  const state = { revision: 0, tags: [{ id: 'red', name: '论文', color: '#FF3B30' }], assignments: {}, appearance: 'tint' };
  let active = null, reads = 0, focused = 0;
  const React = {
    createElement: (type, props, ...children) => ({ type, props, children }),
    useSyncExternalStore: (_subscribe, getSnapshot) => getSnapshot(),
    useEffect() {},
    useId: () => ':r0:',
  };
  const contextMenus = {
    active: { getSnapshot: () => active, subscribe: () => () => {} },
    open(target, point) { active = target; opened.push({ target, point }); },
    close() { active = null; }, notify() {},
    register(contribution) { menus.push(contribution); return () => disposed.push(contribution.target); },
  };
  let plugin;
  vm.runInNewContext(readFileSync(new URL('../client.js', import.meta.url), 'utf8'), {
    window: { __ModuleLoader__: { load(spec) { plugin = spec.factory(name => name === 'react' ? React : { createPortal: (child, host) => ({ child, host }) }); } } },
    document: { body: {} },
    sessionStorage: { getItem: () => null },
    fetch: async (_url, options) => {
      const command = options.body && JSON.parse(options.body);
      if (command) {
        requests.push(command);
        state.revision++;
        if (command.op === 'assign') state.assignments[command.sessionId] = command.enabled ? [command.id] : [];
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
  const load = () => {
    direct.observe()[0].set(structuredClone(state));
    const ui = direct.observe()[1];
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
  return { slots, direct, session, button, target, render, event, requests, opened, contextMenus, load,
    state, cleanups, disposed, get reads() { return reads; }, get focused() { return focused; } };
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

test('button captures its own session and opens a flat shared popup without row activation', () => {
  const app = harness(), button = app.render();
  button.props.onPointerDown(app.event());
  button.props.onDoubleClick(app.event());
  button.props.onClick(app.event());
  assert.equal(app.reads, 3);
  assert.equal(app.focused, 1);
  assert.deepEqual(JSON.parse(JSON.stringify(app.opened)), [{ target: { kind: NS, value: app.target }, point: { x: 120, y: 240 } }]);
  assert.equal(app.render().props['aria-expanded'], true);
  app.load();
  const actions = app.direct.resolve(app.target);
  assert.deepEqual(Array.from(actions, action => action.id), ['red', 'create']);
  assert.equal(actions.some(action => action.children), false);
  app.contextMenus.close();
  assert.equal(app.render().props['aria-expanded'], false);
});

test('hover and right-click share live membership, create, and clear actions', async () => {
  const app = harness();
  const directActions = () => app.direct.resolve(app.target);
  const contextActions = () => app.session.resolve(app.target)[0].children;
  assert.deepEqual(Array.from(directActions(), action => action.id), Array.from(contextActions(), action => action.id));
  assert.equal(directActions()[0].disabled, true); // initial data still loading
  app.load();
  await directActions()[0].run();
  assert.deepEqual(app.requests[0], { op: 'assign', sessionId: 'session-target', id: 'red', enabled: true });
  assert.equal(directActions()[0].label, '✓  论文');
  assert.equal(contextActions()[0].label, '✓  论文');
  assert.equal(directActions().find(action => action.id === 'create').disabled, false);
  await contextActions()[0].run();
  assert.equal(app.requests[1].enabled, false);
  await directActions()[0].run();
  await directActions().find(action => action.id === 'clear').run();
  assert.deepEqual(app.requests.at(-1), { op: 'clear', sessionId: 'session-target' });
  assert.equal(directActions().some(action => action.id === 'clear'), false);
});

test('new-tag action closes popup, preserves target, and both providers dispose on unload', () => {
  const app = harness();
  app.render().props.onClick(app.event());
  app.direct.resolve(app.target).find(action => action.id === 'create').run();
  assert.equal(app.render().props['aria-expanded'], false);
  const overlay = app.slots.find(slot => slot.name === 'shell.overlay');
  const modal = overlay.component().children[0].child.props.modal;
  assert.equal(modal.kind, 'create');
  assert.equal(modal.sessionId, app.target.sessionId);
  assert.equal(app.session.resolve(app.target)[0].afterContent, true);
  assert.equal(app.direct.observe()[0], app.session.observe()[0]);
  for (const cleanup of app.cleanups) cleanup();
  assert.deepEqual(app.disposed.sort(), [NS, 'session'].sort());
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

test('clear actions share a registered horizontal strike-through tag icon', () => {
  const app = harness();
  app.state.assignments['session-target'] = ['red'];
  app.load();
  const direct = app.direct.resolve(app.target).find(action => action.id === 'clear');
  const topLevel = app.session.resolve(app.target).find(action => action.id === 'clear');
  assert.deepEqual(JSON.parse(JSON.stringify(direct.icon)), JSON.parse(JSON.stringify(topLevel.icon)));
  const icon = app.slots.find(slot => slot.name === 'contextMenu.icon' && slot.key === `${NS}.clear`);
  assert.ok(icon, 'strike-through tag icon is registered under the action key');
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
  const toggle = nodes.find(node => node.type === 'input' && node.props?.type === 'checkbox');
  assert.ok(toggle, 'default-label switch is rendered');
  assert.equal(toggle.props.checked, false);
  await toggle.props.onChange({ target: { checked: true } });
  assert.deepEqual(app.requests[0], { op: 'default', enabled: true });

  const select = nodes.find(node => node.type === 'select' && node.props?.['aria-label'] === '新会话默认标签');
  assert.ok(select, 'default-label selector is rendered');
  assert.equal(select.props.value, 'red');
  app.state.defaultEnabled = true;
  app.load();
  await select.props.onChange({ target: { value: 'red' } });
  assert.deepEqual(app.requests[1], { op: 'default', tagId: 'red' });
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
