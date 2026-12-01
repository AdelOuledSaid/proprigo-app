'use strict';
// v1.18.0 : attribution manuelle, distance depuis le ménage d'avant ou d'après, l'admin peut choisir loin
const test = require('node:test');
const assert = require('node:assert');
const { createApp } = require('../src/app');
const engine = require('../src/engine');

const setup = () => {
  const app = createApp({ dbFile: ':memory:', adminPassword: 'admin-test-123', now: () => new Date('2026-12-01T08:00:00Z') });
  const db = app.db;
  const id = (email) => db.prepare('SELECT id FROM users WHERE email = ?').get(email).id;
  const claire = id('claire@proprigo.test');
  const mk = (cp, time, extra = {}) => Number(db.prepare(`INSERT INTO bookings (client_id, service, hours, cp, address, date, time, urgent, kit, total, zone, paid, payment_status, status, checklist, worker_id)
    VALUES (?, 'menage', 2, ?, '12 rue de Paradis', '2026-12-09', ?, 0, 0, 72, 'IDF', 1, 'paye', ?, '[]', ?)`).run(claire, cp, time, extra.status || 'en_attente', extra.worker || null).lastInsertRowid);
  return { app, db, id, mk };
};

test('attribution manuelle : rien n\'est proposé tout seul, une seule alerte, « Choix automatique » marche toujours', () => {
  const { app, db, mk } = setup();
  try {
    db.prepare("INSERT INTO settings (key, value) VALUES ('attribution', '{\"manual\":true}')").run();
    assert.equal(engine.manualMode(db), true);
    const b = mk('75011', '10:00');
    const r = engine.assign(db, b);
    assert.equal(r.manual, true);
    assert.equal(db.prepare('SELECT status FROM bookings WHERE id = ?').get(b).status, 'en_attente');
    assert.equal(db.prepare("SELECT COUNT(*) AS n FROM offers WHERE booking_id = ?").get(b).n, 0, 'aucune proposition envoyée');
    engine.assign(db, b); engine.retryPending(db);
    assert.equal(db.prepare("SELECT COUNT(*) AS n FROM unassigned_alerts WHERE booking_id = ? AND level = 'manuel'").get(b).n, 1, 'une seule alerte');
    const f = engine.assign(db, b, { force: true });
    assert.ok(['attribuee', 'proposee'].includes(f.status), 'le bouton automatique attribue quand même');
  } finally { app.server.close(); }
});

test('distance : comptée depuis le ménage d\'avant le même jour ; trop loin = pas en automatique, mais l\'admin peut choisir', () => {
  const { app, db, id, mk } = setup();
  try {
    const fatima = id('fatima@proprigo.test'); // habite 75011
    const probe = { id: -1, date: '2026-12-09', cp: '75011', time: '13:00', hours: 2, service: 'menage' };
    let w = engine.candidates(db, probe).find((x) => x.user_id === fatima);
    assert.ok(w && w.near === null && w.d === 0, 'sans autre ménage : depuis chez elle');
    mk('93100', '09:00', { status: 'attribuee', worker: fatima }); // Montreuil le matin
    w = engine.candidates(db, probe).find((x) => x.user_id === fatima);
    assert.ok(w, 'Montreuil – Paris 11e reste acceptable');
    assert.equal(w.near.cp, '93100');
    assert.equal(w.d, engine.distance('93100', '75011'), 'distance depuis le ménage du matin, pas depuis chez elle');
    mk('92100', '16:00', { status: 'attribuee', worker: fatima }); // Boulogne l'après-midi : trop loin pour enchaîner
    const p2 = { ...probe, time: '13:00' };
    assert.ok(engine.distance('75011', '92100') > engine.MAX_HOP);
    assert.ok(!engine.candidates(db, p2).some((x) => x.user_id === fatima), 'automatique : pas d\'enchaînement à plus de 10 km');
    assert.ok(engine.candidates(db, p2, { anyDistance: true }).some((x) => x.user_id === fatima), 'l\'admin la voit quand même');
  } finally { app.server.close(); }
});
