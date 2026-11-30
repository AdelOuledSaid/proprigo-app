'use strict';
// v1.15.0 : audit du moteur d'attribution et alerte « ménage sans intervenant »
const test = require('node:test');
const assert = require('node:assert');
const { createApp } = require('../src/app');
const engine = require('../src/engine');

test('heures et codes postaux invalides : aucune comparaison faussée', () => {
  assert.equal(engine.toMin('09:30'), 570);
  assert.ok(Number.isNaN(engine.toMin('9h30')));
  assert.ok(Number.isNaN(engine.toMin('25:00')));
  assert.ok(Number.isNaN(engine.toMin(undefined)));
  assert.equal(engine.distance('abc', '75011'), 999);
  assert.equal(engine.distance('75011', '75011'), 0);
});

test('moteur : pas plus de 10 h de travail par jour, bureaux de 6 h à 22 h', () => {
  const app = createApp({ dbFile: ':memory:', adminPassword: 'admin-test-123', now: () => new Date('2026-12-01T08:00:00Z') });
  try {
    const db = app.db;
    const ines = db.prepare("SELECT id FROM users WHERE email = 'ines@proprigo.test'").get().id;
    const cid = db.prepare("SELECT id FROM users WHERE email = 'claire@proprigo.test'").get().id;
    db.prepare('UPDATE availability SET start = ?, "end" = ? WHERE worker_id = ?').run('06:00', '23:00', ines);
    const day = '2026-12-08';
    const add = (time, hours) => db.prepare(`INSERT INTO bookings (client_id, service, hours, cp, address, date, time, urgent, kit, total, zone, paid, payment_status, status, checklist, worker_id) VALUES (?, 'menage', ?, '75011', 'x', ?, ?, 0, 0, 100, 'IDF', 1, 'paye', 'attribuee', '[]', ?)`).run(cid, hours, day, time, ines);
    add('07:00', 4); add('12:00', 4); // 8 h déjà prévues
    const can = (hours) => engine.candidates(db, { id: -1, date: day, cp: '75011', time: '17:00', hours }).some((w) => w.user_id === ines);
    assert.equal(can(2), true, '8 h + 2 h = 10 h : possible');
    assert.equal(can(3), false, '8 h + 3 h = 11 h : refusé');
    assert.deepEqual(engine.candidates(db, { id: -1, date: day, cp: '75011', time: 'xx', hours: 2 }), []);
    assert.ok(engine.requestSlots({ hours: 2, service: 'bureau' }).includes('06:00'));
    assert.equal(engine.slotsFor(db, ines, { date: '2026-12-09', cp: '75011', hours: 2, service: 'bureau' })[0], '06:00');
    assert.equal(engine.slotsFor(db, ines, { date: '2026-12-09', cp: '75011', hours: 2 })[0], '07:00');
  } finally { app.server.close(); }
});

test('alerte à l\'équipe : un ménage payé, proche et sans intervenant, une seule fois par palier', () => {
  const app = createApp({ dbFile: ':memory:', adminPassword: 'admin-test-123', now: () => new Date('2026-12-01T08:00:00Z') });
  try {
    const db = app.db;
    const cid = db.prepare("SELECT id FROM users WHERE email = 'claire@proprigo.test'").get().id;
    db.prepare('UPDATE workers SET absent = 1').run(); // personne de disponible
    const bk = (date, time, pay) => Number(db.prepare(`INSERT INTO bookings (client_id, service, hours, cp, address, date, time, urgent, kit, total, zone, paid, payment_status, status, checklist) VALUES (?, 'menage', 3, '75011', 'x', ?, ?, 0, 0, 108, 'IDF', 1, ?, 'en_attente', '[]')`).run(cid, date, time, pay).lastInsertRowid);
    const soon = bk('2026-12-02', '10:00', 'paye'); // dans 25 h (heure de Paris)
    bk('2026-12-02', '11:00', 'en_attente_paiement'); // pas payé : pas d'alerte
    bk('2026-12-20', '10:00', 'paye'); // lointain : pas d'alerte
    const first = app.runUnassignedAlerts();
    assert.deepEqual(first.map((a) => [a.booking_id, a.level]), [[soon, '48h']]);
    assert.equal(app.runUnassignedAlerts().length, 0, 'pas deux fois la même alerte');
    assert.ok(db.prepare("SELECT 1 FROM events WHERE text LIKE ?").get(`%réservation n° ${soon}%sans intervenant%`));
  } finally { app.server.close(); }
});
