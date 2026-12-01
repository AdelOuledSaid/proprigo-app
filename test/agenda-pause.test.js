'use strict';
// v1.16.0 : « Ajouter à mon agenda » et pause du ménage régulier
const test = require('node:test');
const assert = require('node:assert');
const { createApp } = require('../src/app');

async function setup() {
  const app = createApp({ dbFile: ':memory:', adminPassword: 'admin-test-123', now: () => new Date('2026-12-01T08:00:00Z') });
  await new Promise((r) => app.server.listen(0, r));
  const base = `http://127.0.0.1:${app.server.address().port}`;
  const login = await fetch(base + '/api/login', { method: 'POST', headers: { 'Content-Type': 'application/json', Origin: base }, body: JSON.stringify({ email: 'claire@proprigo.test', password: 'demo-proprigo' }) });
  const cookie = login.headers.get('set-cookie').split(';')[0];
  const call = (method, path, body) => fetch(base + path, { method, headers: { Cookie: cookie, Origin: base, 'Content-Type': 'application/json' }, body: body ? JSON.stringify(body) : undefined });
  return { app, call };
}

test('agenda : fichier .ics à l\'heure de Paris, réservé au client', async () => {
  const { app, call } = await setup();
  try {
    const db = app.db;
    const cid = db.prepare("SELECT id FROM users WHERE email = 'claire@proprigo.test'").get().id;
    const id = Number(db.prepare(`INSERT INTO bookings (client_id, service, hours, cp, address, date, time, urgent, kit, total, zone, paid, payment_status, status, checklist) VALUES (?, 'menage', 3, '75011', '12 rue Oberkampf', '2026-12-10', '09:30', 0, 0, 108, 'IDF', 1, 'paye', 'en_attente', '[]')`).run(cid).lastInsertRowid);
    const r = await call('GET', `/api/bookings/${id}/calendar.ics`);
    assert.equal(r.status, 200);
    assert.match(r.headers.get('content-type'), /text\/calendar/);
    const ics = await r.text();
    assert.match(ics, /DTSTART;TZID=Europe\/Paris:20261210T093000/);
    assert.match(ics, /DTEND;TZID=Europe\/Paris:20261210T123000/);
    assert.match(ics, /LOCATION:12 rue Oberkampf\\, 75011/);
    const other = db.prepare("SELECT id FROM users WHERE role = 'client' AND email <> 'claire@proprigo.test'").get();
    if (other) {
      const id2 = Number(db.prepare(`INSERT INTO bookings (client_id, service, hours, cp, address, date, time, urgent, kit, total, zone, paid, payment_status, status, checklist) VALUES (?, 'menage', 3, '75011', 'x', '2026-12-10', '09:30', 0, 0, 108, 'IDF', 1, 'paye', 'en_attente', '[]')`).run(other.id).lastInsertRowid);
      assert.equal((await call('GET', `/api/bookings/${id2}/calendar.ics`)).status, 404, 'pas le ménage d\'un autre client');
    }
  } finally { app.server.close(); }
});

test('pause : les passages de la période sont retirés et remboursés, la suite reste prévue', async () => {
  const { app, call } = await setup();
  try {
    const db = app.db;
    const cid = db.prepare("SELECT id FROM users WHERE email = 'claire@proprigo.test'").get().id;
    const sid = Number(db.prepare('INSERT INTO series (client_id, every_days) VALUES (?, 7)').run(cid).lastInsertRowid);
    const mk = (date) => Number(db.prepare(`INSERT INTO bookings (client_id, service, hours, cp, address, date, time, urgent, kit, total, zone, paid, payment_status, status, checklist, series_id) VALUES (?, 'menage', 3, '75011', 'x', ?, '10:00', 0, 0, 108, 'IDF', 1, 'paye', 'attribuee', '[]', ?)`).run(cid, date, sid).lastInsertRowid);
    const d1 = mk('2026-12-01'); const d2 = mk('2026-12-15'); const d3 = mk('2026-12-22'); const d4 = mk('2026-12-29');
    const soon = await call('POST', `/api/series/${sid}/pause`, { from: '2026-12-01', to: '2026-12-31' });
    assert.equal(soon.status, 409, 'le ménage d\'aujourd\'hui ne peut plus être retiré');
    const r = await call('POST', `/api/series/${sid}/pause`, { from: '2026-12-14', to: '2026-12-23' });
    assert.equal(r.status, 200);
    const j = await r.json();
    assert.equal(j.removed, 2);
    assert.equal(j.refund, 216);
    const st = (id) => db.prepare('SELECT status, paused, payment_status FROM bookings WHERE id = ?').get(id);
    assert.deepEqual({ ...st(d2) }, { status: 'annulee', paused: 1, payment_status: 'a_rembourser' });
    assert.equal(st(d3).paused, 1);
    assert.equal(st(d1).status, 'attribuee'); assert.equal(st(d4).status, 'attribuee');
    assert.equal(db.prepare('SELECT active FROM series WHERE id = ?').get(sid).active, 1, 'la récurrence continue');
    assert.equal((await call('POST', `/api/series/${sid}/pause`, { from: '2026-12-24', to: '2027-06-01' })).status, 400, 'maximum 3 mois');
  } finally { app.server.close(); }
});
