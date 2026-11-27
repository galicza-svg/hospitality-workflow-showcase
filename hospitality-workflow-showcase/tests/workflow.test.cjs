const assert = require('node:assert/strict');
const test = require('node:test');
const { category, eventDate, guestCount, spreadsheetSafe, processEnquiry, processMenu } = require('../src/triage.js');
const fixtures = require('../examples/fictional-scenarios.json');

test('routes private dining email, excludes administrative emails', () => {
  assert.equal(category('Private Dining enquiry'), 'event-enquiry');
  assert.equal(category('Purchase order #123'), 'administrative');
  assert.equal(category('General hello'), 'unclassified');
});
test('validates date rather than guessing an invalid date', () => {
  assert.equal(eventDate('2027-03-18'), '2027-03-18');
  assert.equal(eventDate('2027-02-30'), '');
  assert.equal(eventDate('next Friday'), '');
});
test('requires a positive guest count and preserves human review', () => {
  assert.equal(guestCount('24 guests'), 24);
  const result = processEnquiry(fixtures.enquiries[0], new Set());
  assert.equal(result.status, 'ready-for-human-review');
  assert.match(result.draft, /check availability/);
});
test('asks for missing enquiry details without sending anything', () => {
  const result = processEnquiry(fixtures.enquiries[1], new Set());
  assert.equal(result.status, 'missing-details');
  assert.equal(result.missing.length, 2);
});
test('deduplicates by message id', () => {
  const ids = new Set(['demo-enquiry-001']);
  assert.equal(processEnquiry(fixtures.enquiries[0], ids).status, 'duplicate');
  assert.equal(processMenu(fixtures.menu[0], new Set(['demo-menu-001'])).status, 'duplicate');
});
test('requires all menu selections before recording', () => {
  const result = processMenu(fixtures.menu[1], new Set());
  assert.equal(result.status, 'missing-details');
  assert.deepEqual(result.missing, ['main']);
});
test('preserves dietary requirements as data for staff review', () => {
  const result = processMenu(fixtures.menu[0], new Set());
  assert.equal(result.status, 'recorded-for-demo');
  assert.match(result.row.dietary, /Vegetarian preference/);
});
test('mitigates spreadsheet formula-like input', () => {
  assert.equal(spreadsheetSafe('=1+1'), "'=1+1");
  assert.equal(spreadsheetSafe('@SUM(A1:A2)'), "'@SUM(A1:A2)");
  const result = processMenu(fixtures.menu[2], new Set());
  assert.ok(result.row.guestName.startsWith("'="));
});
test('does not record messages with a missing ID', () => {
  assert.equal(processMenu({ fields: fixtures.menu[0].fields }, new Set()).status, 'needs-review');
});
