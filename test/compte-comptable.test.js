'use strict';
// v1.19.0 : compte comptable en lecture seule et pack comptable du mois (.zip)
const test = require('node:test');
const assert = require('node:assert');
const zlib = require('node:zlib');
const { createApp } = require('../src/app');

// lit un .zip (méthode deflate) : { nom: contenu }
function unzip(buf) {
  const out = {}; let p = 0;
  while (buf.readUInt32LE(p) === 0x04034b50) {
    const size = buf.readUInt32LE(p + 18); const nlen = buf.readUInt16LE(p + 26); const xlen = buf.readUInt16LE(p + 28);
    const name = buf.subarray(p + 30, p + 30 + nlen).toString('utf8');
    const data = buf.subarray(p + 30 + nlen + xlen, p + 30 + nlen + xlen + size);
    const raw = zlib.inflateRawSync(data);
    assert.equal(zlib.crc32(raw) >>> 0, buf.readUInt32LE(p + 14), `CRC de ${name}`);
    out[name] = raw.toString('utf8');
    p += 30 + nlen + xlen + size;
  }
  return out;
}

test('compte comptable : lit la comptabilité, ne peut rien modifier ; pack .zip complet', async () => {
  const app = createApp({ dbFile: ':memory:', adminPassword: 'admin-test-123', now: () => new Date('2026-12-08T09:00:00Z') });
  await new Promise((r) => app.server.listen(0, r));
  const base = `http://127.0.0.1:${app.server.address().port}`;
  try {
    const db = app.db;
    const owner = db.prepare("SELECT id FROM users WHERE role = 'admin'").get().id;
    const sess = (u, t) => { db.prepare('INSERT INTO sessions (token, user_id, expires) VALUES (?, ?, ?)').run(t.repeat(64), u, Date.now() + 864e5); return t.repeat(64); };
    const O = sess(owner, 'o');
    const call = async (tok, method, path, body) => {
      const r = await fetch(base + path, { method, headers: { Cookie: `sid=${tok}`, 'Sec-Fetch-Site': 'same-origin', ...(body ? { 'Content-Type': 'application/json' } : {}) }, body: body ? JSON.stringify(body) : undefined });
      return { status: r.status, type: r.headers.get('content-type'), buf: Buffer.from(await r.arrayBuffer()) };
    };
    // le responsable crée le compte comptable
    let r = await call(O, 'POST', '/api/admin/staff', { name: 'Cabinet Test', email: 'compta@cabinet.test', password: 'motdepasse-solide-1', level: 'comptable' });
    assert.equal(r.status, 201, r.buf.toString());
    const acc = db.prepare("SELECT id, staff_level FROM users WHERE email = 'compta@cabinet.test'").get();
    assert.equal(acc.staff_level, 'comptable');
    const A = sess(acc.id, 'c');
    // une vente en décembre
    const claire = db.prepare("SELECT id FROM users WHERE email = 'claire@proprigo.test'").get().id;
    const b = Number(db.prepare(`INSERT INTO bookings (client_id, service, hours, cp, address, date, time, urgent, kit, total, zone, paid, payment_status, status, checklist)
      VALUES (?, 'menage', 2, '75011', '12 rue de Paradis', '2026-12-02', '10:00', 0, 0, 72, 'IDF', 1, 'paye', 'terminee', '[]')`).run(claire).lastInsertRowid);
    db.prepare("INSERT INTO invoices (kind, year, seq, number, booking_id, client_id, amount_cents, tva_rate, issued_at) VALUES ('facture', 2026, 1, 'F2026-0001', ?, ?, 7200, 0, '2026-12-02T12:00:00Z')").run(b, claire);

    // lecture autorisée
    for (const p of ['/api/me', '/api/admin/compta?month=2026-12', '/api/admin/compta/print?month=2026-12', '/api/admin/invoices.csv?month=2026-12', '/api/admin/payments.csv?month=2026-12', '/api/admin/payouts.csv?month=2026-12']) {
      assert.equal((await call(A, 'GET', p)).status, 200, p);
    }
    // tout le reste refusé
    for (const p of ['/api/admin/overview', '/api/admin/planning', '/api/admin/staff', '/api/admin/clients/1', '/api/admin/payouts']) assert.equal((await call(A, 'GET', p)).status, 403, p);
    assert.equal((await call(A, 'POST', '/api/admin/staff', { name: 'X', email: 'x@x.test', password: 'motdepasse-solide-2' })).status, 403);
    assert.equal((await call(A, 'POST', '/api/admin/attribution', { manual: true })).status, 403);
    // il n'est ni « responsable » ni destinataire des alertes
    assert.ok(!app.db.prepare("SELECT email FROM users WHERE role = 'admin' AND staff_level IS NULL").all().some((u) => u.email === 'compta@cabinet.test'));

    // pack du mois
    r = await call(A, 'GET', '/api/admin/compta/pack.zip?month=2026-12');
    assert.equal(r.status, 200);
    assert.equal(r.type, 'application/zip');
    const files = unzip(r.buf);
    const names = Object.keys(files);
    for (const n of ['LISEZ-MOI.txt', '1-synthese-2026-12.html', '2-factures-2026-12.csv', '2-factures-2026-12-toutes.html', 'factures/F2026-0001.html', '3-paiements-2026-12.csv', '4-versements-intervenantes-2026-12.csv', '5-paie-salariees-2026-12.csv']) {
      assert.ok(names.includes(n), `${n} manque (${names.join(', ')})`);
    }
    assert.match(files['2-factures-2026-12.csv'], /F2026-0001/);
    assert.match(files['factures/F2026-0001.html'], /F2026-0001/);
    assert.equal((await call(O, 'GET', '/api/admin/compta/pack.zip?month=2026-13')).status, 400);
  } finally { app.server.close(); }
});
