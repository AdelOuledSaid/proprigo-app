'use strict';
// v1.18.3 : « idempotency_key_in_use » = un autre message encaisse déjà ce paiement → on attend, ce n'est pas une erreur
const test = require('node:test');
const assert = require('node:assert');
const stripePay = require('../src/stripe-pay');

test('encaissement déjà en cours : on attend le premier au lieu d\'échouer', async () => {
  const realFetch = global.fetch;
  const oldKey = process.env.STRIPE_SECRET_KEY;
  process.env.STRIPE_SECRET_KEY = 'sk_test_x';
  stripePay.captureIntent.waitMs = 5;
  let gets = 0;
  global.fetch = async (url, init) => {
    if (init.method === 'POST') return new Response(JSON.stringify({ error: { code: 'idempotency_key_in_use' } }), { status: 409 });
    gets += 1; // le premier encaissement se termine au 2e coup d'œil
    return new Response(JSON.stringify({ id: 'pi_123', status: gets >= 2 ? 'succeeded' : 'requires_capture' }), { status: 200 });
  };
  try {
    const r = await stripePay.captureIntent('pi_123');
    assert.equal(r.status, 'succeeded');
    assert.equal(gets, 2);
    // un vrai refus (carte) reste une erreur, sans attendre
    gets = -100;
    global.fetch = async (url, init) => (init.method === 'POST'
      ? new Response(JSON.stringify({ error: { code: 'card_declined' } }), { status: 402 })
      : new Response(JSON.stringify({ id: 'pi_123', status: 'requires_capture' }), { status: 200 }));
    await assert.rejects(stripePay.captureIntent('pi_123'), /card_declined/);
  } finally { global.fetch = realFetch; process.env.STRIPE_SECRET_KEY = oldKey; stripePay.captureIntent.waitMs = 700; }
});
