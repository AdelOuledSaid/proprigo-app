'use strict';
// v1.17.2 : en production, l'admin peut attribuer un ménage d'entreprise payé au mois (virement ou prélèvement)
const test = require('node:test');
const assert = require('node:assert');
const { createApp } = require('../src/app');

test('attribution manuelle en production : carte payée, virement mensuel, prélèvement oui ; non payé non', async () => {
  const app = createApp({ dbFile: ':memory:', adminPassword: 'admin-test-123', production: true });
  await new Promise((r) => app.server.listen(0, r));
  const base = `http://127.0.0.1:${app.server.address().port}`;
  try {
    const db = app.db;
    const cid = db.prepare("SELECT id FROM users WHERE role = 'admin'").get().id;
    db.prepare('INSERT INTO sessions (token, user_id, expires) VALUES (?, ?, ?)').run('t'.repeat(64), cid, Date.now() + 864e5);
    const cookie = `sid=${'t'.repeat(64)}`;
    const mk = (pay, paid) => Number(db.prepare(`INSERT INTO bookings (client_id, service, hours, cp, address, date, time, urgent, kit, total, zone, paid, payment_status, status, checklist) VALUES (?, 'bureau', 3, '75011', 'x', '2026-12-20', '10:00', 0, 0, 130, 'IDF', ?, ?, 'en_attente', '[]')`).run(cid, paid, pay).lastInsertRowid);
    const assign = (id) => fetch(`${base}/api/admin/bookings/${id}/assign`, { method: 'POST', headers: { Cookie: cookie, 'Sec-Fetch-Site': 'same-origin', 'Content-Type': 'application/json' }, body: JSON.stringify({ worker_id: 'auto' }) });
    for (const [pay, paid] of [['paye', 1], ['virement', 0], ['virement_facture', 0], ['prelevement', 0]]) assert.equal((await assign(mk(pay, paid))).status, 200, pay);
    for (const pay of ['en_attente_paiement', 'paiement_echoue', 'simule']) assert.equal((await assign(mk(pay, 0))).status, 409, pay);
  } finally { app.server.close(); }
});
