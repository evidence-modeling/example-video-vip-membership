import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const { data } = JSON.parse(readFileSync(
  new URL('../.evidence/acceptance/evidence-acceptance.json', import.meta.url), 'utf8',
));

function writes(id) {
  const flow = data.flows.find(flow => flow.id === id);
  assert.ok(flow, 'Missing flow ' + id);
  return Object.fromEntries(flow.steps
    .filter(step => step.route.method.toUpperCase() === 'POST')
    .map(step => {
      const example = data.examples[step.exampleRef];
      return [example.origin.stepRef, example.value];
    }));
}

test('renewal uses a new transaction while cooling-off refunds the original payment', () => {
  const renewal = writes('renew-membership');
  const refund = writes('cooling-off-refund');
  assert.equal(renewal.renewed.transaction_id, renewal['next-paid'].transaction_id);
  assert.notEqual(renewal.renewed.transaction_id, renewal.paid.transaction_id);
  assert.ok(Date.parse(renewal.renewed.active_until) > Date.parse(renewal.activated.active_until));
  assert.equal(refund.cancel.recharge_id, refund.paid.recharge_id);
  assert.equal(refund.refund.original_transaction_id, refund.paid.transaction_id);
  assert.equal(refund.refund.refunded_minor, refund.paid.paid_minor);
  assert.ok(Date.parse(refund.refund.confirmed_at) <= Date.parse(refund.cancel.expired_at));
});
