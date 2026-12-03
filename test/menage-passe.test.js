'use strict';
// v1.18.5 : ménage dont la date est passée sans être terminé dans l'appli
const test = require('node:test');
const assert = require('node:assert');
const { createApp } = require('../src/app');

test('ménage passé : l\'intervenante le signale, l\'admin confirme « fait » ou le déplace', async () => {
  const app = createApp({ dbFile: ':memory:', adminPassword: 'admin-test-123', now: () => new Date('2026-12-03T09:00:00Z') });
  await new Promise((r) => app.server.listen(0, r));
  const base = `http://127.0.0.1:${app.server.address().port}`;
  try {
    const db = app.db;
    const uid = (email) => db.prepare('SELECT id FROM users WHERE email = ?').get(email).id;
    const admin = db.prepare("SELECT id FROM users WHERE role = 'admin'").get().id;
    const fatima = uid('fatima@proprigo.test'); const claire = uid('claire@proprigo.test');
    const sess = (u, t) => { db.prepare('INSERT INTO sessions (token, user_id, expires) VALUES (?, ?, ?)').run(t.repeat(64), u, Date.now() + 864e5); return t.repeat(64); };
    const A = sess(admin, 'a'); const W = sess(fatima, 'w');
    const post = async (tok, path, body = {}) => { const r = await fetch(base + path, { method: 'POST', headers: { Cookie: `sid=${tok}`, 'Sec-Fetch-Site': 'same-origin', 'Content-Type': 'application/json' }, body: JSON.stringify(body) }); return { status: r.status, body: await r.json() }; };
    const mk = (date, time = '10:00', worker = fatima) => Number(db.prepare(`INSERT INTO bookings (client_id, service, hours, cp, address, date, time, urgent, kit, total, zone, paid, payment_status, status, checklist, worker_id)
      VALUES (?, 'menage', 2, '75011', '12 rue de Paradis', ?, ?, 0, 0, 72, 'IDF', 1, 'paye', 'attribuee', '[]', ?)`).run(claire, date, time, worker).lastInsertRowid);
    const st = (id) => db.prepare('SELECT * FROM bookings WHERE id = ?').get(id);

    // 1) oublié de cliquer : elle le signale, l'admin confirme
    const b1 = mk('2026-12-01');
    let r = await post(W, `/api/worker/missions/${b1}/late-done`);
    assert.equal(r.status, 200, JSON.stringify(r.body));
    assert.ok(st(b1).late_claim_at, 'signalement enregistré');
    assert.equal(st(b1).status, 'attribuee', 'pas terminé sans confirmation');
    r = await post(A, `/api/admin/bookings/${b1}/done`);
    assert.equal(r.status, 200, JSON.stringify(r.body));
    assert.equal(st(b1).status, 'terminee');
    assert.ok(st(b1).finished_at);
    assert.equal((await post(A, `/api/admin/bookings/${b1}/done`)).status, 409, 'pas deux fois');

    // pas de signalement « après coup » pour un ménage à venir
    const fut = mk('2026-12-10');
    assert.equal((await post(W, `/api/worker/missions/${fut}/late-done`)).status, 409);
    assert.equal((await post(A, `/api/admin/bookings/${fut}/done`)).status, 409, 'un ménage futur ne peut pas être « fait »');

    // 2) pas fait : l'admin le déplace, même prix, même intervenante si libre
    const b2 = mk('2026-12-02', '14:00');
    assert.equal((await post(A, `/api/admin/bookings/${b2}/move`, { date: '2026-12-01', time: '10:00' })).status, 400, 'pas dans le passé');
    r = await post(A, `/api/admin/bookings/${b2}/move`, { date: '2026-12-08', time: '10:00' });
    assert.equal(r.status, 200, JSON.stringify(r.body));
    let b = st(b2);
    assert.equal(b.date, '2026-12-08'); assert.equal(b.time, '10:00');
    assert.equal(b.total, 72, 'prix inchangé');
    assert.equal(b.worker_id, fatima); assert.equal(b.status, 'attribuee');

    // intervenante déjà prise sur le nouveau créneau : le ménage repart à attribuer (ou à une autre)
    mk('2026-12-09', '10:00');
    r = await post(A, `/api/admin/bookings/${b2}/move`, { date: '2026-12-09', time: '10:00' });
    assert.equal(r.status, 200, JSON.stringify(r.body));
    b = st(b2);
    assert.notEqual(b.worker_id, fatima, 'Fatima n\'est pas libre');
    assert.ok(['en_attente', 'proposee', 'attribuee'].includes(b.status));

    // un ménage terminé ne se déplace pas
    assert.equal((await post(A, `/api/admin/bookings/${b1}/move`, { date: '2026-12-08', time: '10:00' })).status, 409);
    // une intervenante ne peut pas utiliser les routes de l'admin
    assert.equal((await post(W, `/api/admin/bookings/${fut}/move`, { date: '2026-12-11', time: '10:00' })).status, 403);
  } finally { app.server.close(); }
});
