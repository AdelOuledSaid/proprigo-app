'use strict';
// v1.18.4 : part du CA hors services à la personne (bureaux, Airbnb), limite 30 % sur l'année civile
const test = require('node:test');
const assert = require('node:assert');
const { createApp } = require('../src/app');

test('compteur hors SAP : calcul, niveaux et marge restante', async () => {
  const app = createApp({ dbFile: ':memory:', adminPassword: 'admin-test-123', now: () => new Date('2026-12-03T09:00:00Z') });
  await new Promise((r) => app.server.listen(0, r));
  const base = `http://127.0.0.1:${app.server.address().port}`;
  try {
    const db = app.db;
    const admin = db.prepare("SELECT id FROM users WHERE role = 'admin'").get().id;
    db.prepare('INSERT INTO sessions (token, user_id, expires) VALUES (?, ?, ?)').run('s'.repeat(64), admin, Date.now() + 864e5);
    const get = async (m) => (await fetch(`${base}/api/admin/sap-share?month=${m}`, { headers: { Cookie: `sid=${'s'.repeat(64)}`, 'Sec-Fetch-Site': 'same-origin' } })).json();
    let seq = 0;
    const sell = (service, euros, issued, kind = 'facture') => {
      const b = Number(db.prepare(`INSERT INTO bookings (client_id, service, hours, cp, address, date, time, urgent, kit, total, zone, paid, payment_status, status, checklist)
        VALUES (?, ?, 3, '75011', '12 rue de Paradis', '2026-11-10', '10:00', 0, 0, ?, 'IDF', 1, 'paye', 'terminee', '[]')`).run(admin, service, euros).lastInsertRowid);
      seq += 1;
      db.prepare('INSERT INTO invoices (kind, year, seq, number, booking_id, client_id, amount_cents, tva_rate, issued_at) VALUES (?, 2026, ?, ?, ?, ?, ?, 0, ?)')
        .run(kind, seq, `T${seq}`, b, admin, euros * 100, issued);
    };
    assert.equal((await get('2026-12')).niveau, 'vide');
    sell('menage', 800, '2026-03-10T10:00:00Z'); sell('grand', 200, '2026-04-10T10:00:00Z'); sell('bureau', 200, '2026-05-10T10:00:00Z');
    let d = await get('2026-12');
    assert.equal(d.sapHT, 100000); assert.equal(d.horsSapHT, 20000);
    assert.equal(d.part, 16.7); assert.equal(d.niveau, 'ok');
    assert.equal(d.margeHorsHT, Math.floor((0.3 / 0.7) * 100000) - 20000, 'reste ≈ 228,57 € HT avant 30 %');
    sell('airbnb', 150, '2026-11-02T10:00:00Z');
    d = await get('2026-12');
    assert.equal(d.niveau, 'attention'); // 350 / 1350 ≈ 25,9 %
    assert.equal((await get('2026-10')).niveau, 'ok', 'novembre exclu si on regarde fin octobre');
    sell('bureau', 200, '2026-11-20T10:00:00Z');
    assert.equal((await get('2026-12')).niveau, 'depasse'); // 550 / 1550 ≈ 35,5 %
    sell('bureau', 200, '2026-11-25T10:00:00Z', 'avoir'); // un avoir réduit le hors SAP
    assert.equal((await get('2026-12')).part, 25.9);
  } finally { app.server.close(); }
});
