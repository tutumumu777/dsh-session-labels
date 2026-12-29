import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { openStore } from '../lib/store.js';
import { autoAssignDefaultTag, isBlankBoundary, isNewOrdinarySession } from '../lib/default-tag.js';
import { apply } from '../index.js';

const session = (id, header = {}) => ({ id, header: { isSeeded: false, ...header } });
function fixture() {
  const root = mkdtempSync(join(tmpdir(), 'labels-default-'));
  const path = join(root, 'labels.sqlite');
  const store = openStore(path);
  store.mutate({ op: 'create', name: 'Later', color: '#FF3B30' });
  const tagId = name => store.snapshot().tags.find(tag => tag.name === name).id;
  return { root, path, store, p3: tagId('P3'), later: tagId('Later') };
}
const read = path => {
  const db = new DatabaseSync(path);
  const state = JSON.parse(db.prepare('SELECT value FROM labels WHERE id=1').get().value);
  db.close();
  return state;
};

test('only brand-new ordinary sessions qualify', () => {
  assert.equal(isNewOrdinarySession(session('session-a'), 'startup'), true);
  assert.equal(isNewOrdinarySession(session('session-a'), 'resume'), false);
  assert.equal(isNewOrdinarySession(session('session-a'), 'clear'), false);
  assert.equal(isNewOrdinarySession(session('session-a', { isSeeded: true }), 'startup'), false);
  assert.equal(isNewOrdinarySession(session('session-a', { origin: 'side' }), 'startup'), false);
  assert.equal(isNewOrdinarySession(session('session-a', { origin: 'rewind' }), 'startup'), false);
  assert.equal(isNewOrdinarySession(session('session-a', { origin: 'subagent' }), 'startup'), false);
  assert.equal(isNewOrdinarySession(session('session-a', { parentSession: 'session-old' }), 'startup'), false);
  assert.equal(isNewOrdinarySession(session('webhook-a'), 'startup'), false);
  assert.equal(isNewOrdinarySession({ id: 'session-a' }, 'startup'), false);
});
test('auto-assigns once, respects the tag mode, and ignores resumes/forks', () => {
  const { root, path, store, p3, later } = fixture();
  try {
    assert.equal(store.snapshot().defaultTagId, p3);
    assert.equal(autoAssignDefaultTag(store, session('session-new'), 'startup'), true);
    assert.deepEqual(read(path).assignments['session-new'], [p3]);
    const revision = read(path).revision;
    assert.equal(autoAssignDefaultTag(store, session('session-new'), 'startup'), false);
    assert.equal(read(path).revision, revision);
    assert.equal(autoAssignDefaultTag(store, session('session-resume'), 'resume'), false);
    assert.equal(autoAssignDefaultTag(store, session('session-fork', { isSeeded: true }), 'startup'), false);
    assert.equal(autoAssignDefaultTag(store, session('session-child', { origin: 'subagent' }), 'startup'), false);
    assert.equal(autoAssignDefaultTag(store, session('session-manual'), 'startup'), true);
    store.mutate({ op: 'assign', sessionId: 'session-manual', id: later, enabled: true });
    const manual = read(path).assignments['session-manual'];
    assert.deepEqual(manual, [later], 'single-tag mode replaces the default label when a manual label is chosen');
    store.mutate({ op: 'assign', sessionId: 'session-manual-only', id: later, enabled: true });
    assert.equal(autoAssignDefaultTag(store, session('session-manual-only'), 'startup'), false,
      'the default label never replaces a tag the user chose first in single-tag mode');
    assert.deepEqual(read(path).assignments['session-manual-only'], [later]);
    store.mutate({ op: 'multi', enabled: true });
    store.mutate({ op: 'assign', sessionId: 'session-manual', id: p3, enabled: true });
    const multi = read(path).assignments['session-manual'];
    assert.equal(multi.includes(later), true);
    assert.equal(multi.includes(p3), true);
  } finally { store.close(); rmSync(root, { recursive: true, force: true }); }
});
test('disabled or removed defaults never write', () => {
  const { root, path, store, p3 } = fixture();
  try {
    store.mutate({ op: 'default', enabled: false });
    assert.equal(autoAssignDefaultTag(store, session('session-off'), 'startup'), false);
    store.mutate({ op: 'default', enabled: true });
    store.mutate({ op: 'remove', id: p3 });
    assert.equal(autoAssignDefaultTag(store, session('session-removed'), 'startup'), false);
    assert.deepEqual(read(path).assignments, {});
  } finally { store.close(); rmSync(root, { recursive: true, force: true }); }
});
test('plugin apply listens on agent/created and tags through the store', () => {
  const previous = process.env.DSH_HOME;
  const root = mkdtempSync(join(tmpdir(), 'labels-apply-'));
  process.env.DSH_HOME = root;
  const cleanup = [];
  try {
    const seed = openStore(join(root, 'session-labels', 'labels.sqlite'));
    const p3 = seed.snapshot().defaultTagId;
    seed.close();
    let listener;
    const ctx = {
      effect(fn) { cleanup.push(fn()); },
      on(name, fn) { assert.equal(name, 'agent/created'); listener = fn; },
      inject(_names, callback) {
        callback({ webServer: { register: () => () => {} }, effect(fn) { cleanup.push(fn()); } });
      },
    };
    apply(ctx);
    listener({ agent: { session: session('session-live') }, source: 'startup' });
    assert.deepEqual(read(join(root, 'session-labels', 'labels.sqlite')).assignments['session-live'], [p3]);
    listener({ agent: { session: session('session-live') }, source: 'startup' });
    assert.deepEqual(read(join(root, 'session-labels', 'labels.sqlite')).assignments['session-live'], [p3]);
    assert.doesNotThrow(() => {
      listener({ agent: { session: session('session-bad', { origin: 'subagent' }) }, source: 'startup' });
      listener({});
    });
  } finally {
    for (const fn of cleanup.reverse()) fn();
    if (previous === undefined) delete process.env.DSH_HOME;
    else process.env.DSH_HOME = previous;
    rmSync(root, { recursive: true, force: true });
  }
});

test('reused blank drafts (resume) are treated as new conversations', () => {
  assert.equal(isNewOrdinarySession(session('session-blank'), 'resume', { blank: true }), true);
  assert.equal(isNewOrdinarySession(session('session-blank'), 'resume'), false);
  assert.equal(isNewOrdinarySession(session('session-fork', { isSeeded: true }), 'resume', { blank: true }), false);
  assert.equal(isNewOrdinarySession(session('session-child', { origin: 'subagent' }), 'resume', { blank: true }), false);
  assert.equal(isBlankBoundary({ openTurnStartSeq: null, lastTurn: 0 }), true);
  assert.equal(isBlankBoundary({ openTurnStartSeq: 0, lastTurn: 0 }), false);
  assert.equal(isBlankBoundary({ openTurnStartSeq: null, lastTurn: 1 }), false);
  assert.equal(isBlankBoundary(undefined), false);
});

test('plugin tags a reused blank draft but not a resumed conversation', () => {
  const previous = process.env.DSH_HOME;
  const root = mkdtempSync(join(tmpdir(), 'labels-blank-'));
  process.env.DSH_HOME = root;
  const cleanup = [];
  try {
    const seed = openStore(join(root, 'session-labels', 'labels.sqlite'));
    const p3 = seed.snapshot().defaultTagId;
    seed.close();
    let listener;
    const agents = { turnBoundaryOf: () => ({ openTurnStartSeq: null, lastTurn: 0 }) };
    const ctx = {
      effect(fn) { cleanup.push(fn()); },
      get(name) { return name === 'agents' ? agents : undefined; },
      on(name, fn) { assert.equal(name, 'agent/created'); listener = fn; },
      inject(_names, callback) { callback({ webServer: { register: () => () => {} }, effect(fn) { cleanup.push(fn()); } }); },
    };
    apply(ctx);
    listener({ agent: { session: session('session-draft') }, source: 'resume' });
    const path = join(root, 'session-labels', 'labels.sqlite');
    assert.deepEqual(read(path).assignments['session-draft'], [p3]);
    agents.turnBoundaryOf = () => ({ openTurnStartSeq: null, lastTurn: 3 });
    listener({ agent: { session: session('session-talked') }, source: 'resume' });
    assert.equal(read(path).assignments['session-talked'], undefined);
  } finally {
    for (const fn of cleanup.reverse()) fn();
    if (previous === undefined) delete process.env.DSH_HOME;
    else process.env.DSH_HOME = previous;
    rmSync(root, { recursive: true, force: true });
  }
});
