'use strict';
// v1.18.1 : intervenante indépendante en coopérative (CAE, entrepreneuse-salariée)
const test = require('node:test');
const assert = require('node:assert');
const { createApp } = require('../src/app');
const engine = require('../src/engine');

test('coopérative : inscription, pièces demandées, étapes, changement de statut', async () => {
  const app = createApp({ dbFile: ':memory:', adminPassword: 'admin-test-123', now: () => new Date('2026-12-01T08:00:00Z') });
  await new Promise((r) => app.server.listen(0, r));
  const base = `http://127.0.0.1:${app.server.address().port}`;
  const call = async (cookie, method, path, body) => {
    const r = await fetch(base + path, { method, headers: { 'Content-Type': 'application/json', 'Sec-Fetch-Site': 'same-origin', ...(cookie ? { Cookie: cookie } : {}) }, body: body ? JSON.stringify(body) : undefined });
    return { status: r.status, data: await r.json().catch(() => ({})), cookie: (r.headers.get('set-cookie') || '').split(';')[0] };
  };
  try {
    const db = app.db;
    const s = await call(null, 'POST', '/api/signup', { role: 'intervenante', name: 'Awa Diallo', email: 'awa@example.fr', password: 'motdepasse123', statut: 'C', cae_name: 'Coopaname', cp: '75020', rate: 20 });
    assert.ok([200, 201].includes(s.status), JSON.stringify(s.data));
    const w = db.prepare("SELECT w.* FROM workers w JOIN users u ON u.id = w.user_id WHERE u.email = 'awa@example.fr'").get();
    assert.equal(w.statut, 'I', 'pour l\'attribution : indépendante (libre de refuser)');
    assert.equal(w.forme, 'cae');
    assert.equal(w.cae_name, 'Coopaname');
    const cookie = s.cookie;
    const docs = await call(cookie, 'GET', '/api/worker/documents');
    const kinds = JSON.stringify(docs.data);
    assert.match(kinds, /"cae"/, 'attestation de la coopérative demandée');
    assert.doesNotMatch(kinds, /"siret"|"urssaf"/, 'pas de SIRET ni d\'URSSAF : c\'est la coopérative qui facture');
    const me = await call(cookie, 'GET', '/api/worker/missions');
    assert.equal(me.data.steps[2], 'Contrat avec la coopérative', 'étape adaptée à la coopérative');
    // retour en auto-entrepreneuse
    const f = await call(cookie, 'POST', '/api/worker/forme', { forme: 'ae' });
    assert.equal(f.status, 200);
    assert.match(JSON.stringify((await call(cookie, 'GET', '/api/worker/documents')).data), /"siret"/);
    assert.equal((await call(cookie, 'POST', '/api/worker/forme', { forme: 'autre' })).status, 400);
    // une salariée n'a pas ce choix
    const sal = await call(null, 'POST', '/api/signup', { role: 'intervenante', name: 'Lina S', email: 'lina@example.fr', password: 'motdepasse123', statut: 'S', cp: '75011' });
    assert.equal((await call(sal.cookie, 'POST', '/api/worker/forme', { forme: 'cae' })).status, 409);
    assert.ok(engine.isActive, 'moteur inchangé');
  } finally { app.server.close(); }
});
