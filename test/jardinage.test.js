'use strict';
// v1.17.0 : jardinage
const test = require('node:test');
const assert = require('node:assert');
const { createApp } = require('../src/app');
const pricing = require('../src/pricing');
const engine = require('../src/engine');

test('jardinage : 42 € de l\'heure en IDF, TVA 20 %, pas d\'option matériel ni d\'options ménage', () => {
  const q = pricing.quote({ service: 'jardin', hours: 3, cp: '92100', date: '2026-12-15', extras: ['repassage'] });
  assert.equal(q.ok, true);
  assert.equal(q.total, 126);
  assert.deepEqual(q.extras, []);
  assert.equal(pricing.tvaFor('jardin'), 0.2);
  assert.equal(pricing.tvaFor('menage'), 0.1);
  assert.equal(q.pro, false, 'particulier : crédit d\'impôt possible');
  assert.equal(pricing.quote({ service: 'jardin', hours: 3, cp: '92100', date: '2026-12-15', kit: true }).ok, false);
  assert.equal(engine.requestSlots({ hours: 2, service: 'jardin' })[0], '08:00');
  assert.equal(engine.requestSlots({ hours: 2, service: 'jardin' }).at(-1), '16:00');
});

test('jardinage : seulement les intervenants volontaires, grille enregistrée complétée sans perte', async () => {
  const app = createApp({ dbFile: ':memory:', adminPassword: 'admin-test-123', now: () => new Date('2026-12-01T08:00:00Z') });
  await new Promise((r) => app.server.listen(0, r));
  const base = `http://127.0.0.1:${app.server.address().port}`;
  try {
    const db = app.db;
    const ines = db.prepare("SELECT id FROM users WHERE email = 'ines@proprigo.test'").get().id;
    const b = { id: -1, date: '2026-12-09', cp: '75011', time: '10:00', hours: 2 };
    assert.ok(engine.candidates(db, { ...b, service: 'menage' }).some((w) => w.user_id === ines));
    assert.ok(!engine.candidates(db, { ...b, service: 'jardin' }).some((w) => w.user_id === ines), 'pas volontaire : pas de jardinage');
    const login = await fetch(base + '/api/login', { method: 'POST', headers: { 'Content-Type': 'application/json', Origin: base }, body: JSON.stringify({ email: 'ines@proprigo.test', password: 'demo-proprigo' }) });
    const cookie = login.headers.get('set-cookie').split(';')[0];
    const r = await fetch(base + '/api/worker/skills', { method: 'POST', headers: { Cookie: cookie, Origin: base, 'Content-Type': 'application/json' }, body: JSON.stringify({ metier: 'les2' }) });
    assert.equal(r.status, 200);
    assert.ok(engine.candidates(db, { ...b, service: 'jardin' }).some((w) => w.user_id === ines), 'les deux : reçoit le jardinage');
    assert.ok(engine.candidates(db, { ...b, service: 'menage' }).some((w) => w.user_id === ines), 'les deux : reçoit le ménage');
    const set = (metier) => fetch(base + '/api/worker/skills', { method: 'POST', headers: { Cookie: cookie, Origin: base, 'Content-Type': 'application/json' }, body: JSON.stringify({ metier }) });
    await set('jardin');
    assert.ok(!engine.candidates(db, { ...b, service: 'menage' }).some((w) => w.user_id === ines), 'jardinage seul : plus de ménage');
    assert.ok(!engine.candidates(db, { ...b, service: 'bureau' }).some((w) => w.user_id === ines), 'jardinage seul : pas de bureaux');
    assert.equal((await (await fetch(base + '/api/worker/skills', { headers: { Cookie: cookie } })).json()).metier, 'jardin');
    assert.equal((await set('peinture')).status, 400);
    const cfg = await (await fetch(base + '/api/config')).json();
    assert.equal(cfg.prices.jardin, 42);
  } finally { app.server.close(); }
});

test('jardinage : une grille enregistrée avant son arrivée garde ses prix et reçoit 42 € par défaut', () => {
  const fs = require('node:fs'); const os = require('node:os'); const path = require('node:path');
  const file = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'pg-')), 'test.db');
  const app1 = createApp({ dbFile: file, adminPassword: 'admin-test-123' });
  const old = pricing.settings(); delete old.grid.IDF.jardin; delete old.grid.FR.jardin; old.grid.IDF.menage = 38;
  app1.db.prepare("INSERT INTO settings (key, value) VALUES ('pricing', ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value").run(JSON.stringify(old));
  app1.server.close(); app1.db.close();
  const app2 = createApp({ dbFile: file, adminPassword: 'admin-test-123' });
  try {
    assert.equal(pricing.GRID.IDF.menage, 38, 'le prix personnalisé est gardé');
    assert.equal(pricing.GRID.IDF.jardin, 42);
    assert.equal(pricing.GRID.FR.jardin, 38);
  } finally { app2.server.close(); app2.db.close(); pricing.applySettings(pricing.DEFAULTS); }
});
