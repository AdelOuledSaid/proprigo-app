'use strict';
// v1.14.0 : synthèse du mois pour le comptable
const test = require('node:test');
const assert = require('node:assert');
const { createApp } = require('../src/app');

test('synthèse comptable : TVA par taux, encaissements, créances, charges', async () => {
  const app = createApp({ dbFile: ':memory:', adminPassword: 'admin-test-123', now: () => new Date('2026-12-02T10:00:00Z') });
  await new Promise((r) => app.server.listen(0, r));
  const base = `http://127.0.0.1:${app.server.address().port}`;
  try {
    const db = app.db;
    const cid = db.prepare("SELECT id FROM users WHERE email = 'claire@proprigo.test'").get().id;
    const ines = db.prepare("SELECT id FROM users WHERE email = 'ines@proprigo.test'").get().id;
    const bk = (service, total) => Number(db.prepare(`INSERT INTO bookings (client_id, service, hours, cp, address, date, time, urgent, kit, total, zone, paid, payment_status, status, checklist, worker_id) VALUES (?, ?, 3, '75011', 'x', '2026-11-10', '10:00', 0, 0, ?, 'IDF', 1, 'paye', 'terminee', '[]', ?)`).run(cid, service, total, ines).lastInsertRowid);
    const inv = (kind, seq, b, cents, rate) => db.prepare('INSERT INTO invoices (kind, year, seq, number, booking_id, client_id, amount_cents, tva_rate, issued_at) VALUES (?, 2026, ?, ?, ?, ?, ?, ?, ?)')
      .run(kind, seq, `${kind === 'facture' ? 'F' : 'A'}2026-${seq}`, b, cid, cents, rate, '2026-11-10T12:00:00.000Z');
    const b1 = bk('menage', 110); const b2 = bk('bureau', 120);
    inv('facture', 1, b1, 11000, 0.1); inv('facture', 2, b2, 12000, 0.2); inv('avoir', 1, b1, 1100, 0.1);
    db.prepare("INSERT INTO transfer_bills (client_id, month, total_cents, issued_at, due_date, ref) VALUES (?, '2026-10', 50000, '2026-11-01T08:00:00.000Z', '2026-12-01', 'R1')").run(cid);
    db.prepare("INSERT INTO transfer_bills (client_id, month, total_cents, issued_at, due_date, paid_at, ref, stripe_pi) VALUES (?, '2026-10', 20000, '2026-11-01T08:00:00.000Z', '2026-12-01', '2026-11-20 09:00:00', 'R2', 'pi_x')").run(cid);
    const login = await fetch(base + '/api/login', { method: 'POST', headers: { 'Content-Type': 'application/json', Origin: base }, body: JSON.stringify({ email: 'admin@proprigo.test', password: 'admin-test-123' }) });
    const cookie = login.headers.get('set-cookie').split(';')[0];
    const d = await (await fetch(base + '/api/admin/compta?month=2026-11', { headers: { Cookie: cookie } })).json();
    const r10 = d.ventes.find((v) => v.rate === 0.1); const r20 = d.ventes.find((v) => v.rate === 0.2);
    assert.equal(r10.ttc, 9900, 'facture moins avoir');
    assert.equal(r10.tva, 900);
    assert.equal(r20.tva, 2000);
    assert.equal(d.totalVentes.ttc, 21900);
    assert.equal(d.nbFactures, 2); assert.equal(d.nbAvoirs, 1);
    assert.equal(d.encaissements.prelevement, 20000, 'relevé payé par prélèvement en novembre');
    assert.deepEqual(d.creances.map((c) => c.ref), ['R1'], 'seul le relevé impayé est une créance');
    const page = await fetch(base + '/api/admin/compta/print?month=2026-11', { headers: { Cookie: cookie } });
    assert.equal(page.status, 200);
    const html = await page.text();
    assert.match(html, /Synthèse comptable/);
    assert.match(html, /TVA collectée/);
    const bad = await fetch(base + '/api/admin/compta?month=2026-13', { headers: { Cookie: cookie } });
    assert.equal(bad.status, 400);
  } finally { app.server.close(); }
});
