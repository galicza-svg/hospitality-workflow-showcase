/*
 * Hospitality Workflow Showcase — fictional, browser-only demonstration.
 * There are no mail connections, storage endpoints, external APIs or real guest records.
 */
(function (root, make) {
  const api = make();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.HospitalityDemo = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const clean = (v) => String(v ?? '').replace(/\u00a0/g, ' ').trim();
  const oneLine = (v) => clean(v).replace(/\s+/g, ' ');
  const canonical = (v) => oneLine(v).normalize('NFKC').toLocaleLowerCase('en-GB');

  // Useful when user-entered strings may be exported to a spreadsheet.
  // Input is always retained in memory only in this demo.
  function spreadsheetSafe(v) {
    const text = clean(v);
    return /^[=+\-@\t\r\n]/.test(text) ? "'" + text : text;
  }

  function category(subject) {
    const s = canonical(subject);
    if (/\b(invoice|remittance|purchase order)\b/.test(s)) return 'administrative';
    if (/\b(private dinner|private dining|group dinner|group lunch|exclusive hire|event enquiry)\b/.test(s)) return 'event-enquiry';
    if (/\b(menu choices?|meal selections?)\b/.test(s)) return 'menu-response';
    return 'unclassified';
  }

  // Deliberately narrow date formats: unfamiliar formats are flagged for staff, never guessed.
  function eventDate(text) {
    const found = oneLine(text).match(/\b(20\d{2}-\d{2}-\d{2})\b/);
    if (!found) return '';
    const iso = found[1];
    const [y, m, d] = iso.split('-').map(Number);
    const date = new Date(Date.UTC(y, m - 1, d));
    return date.getUTCFullYear() === y && date.getUTCMonth() === m - 1 && date.getUTCDate() === d ? iso : '';
  }

  function guestCount(text) {
    const s = oneLine(text);
    const found = s.match(/\b(?:guest count\s*:\s*(\d+)|(\d+)\s+guests?)\b/i);
    return found ? Number(found[1] ?? found[2]) : 0;
  }

  function processEnquiry(entry, processedIds) {
    const id = clean(entry.id);
    if (!id) return { status: 'needs-review', reason: 'Missing message identifier; cannot safely check duplicates.' };
    if (processedIds.has(id)) return { status: 'duplicate', id, reason: 'Message ID already processed — no new action.' };
    const kind = category(entry.subject);
    if (kind !== 'event-enquiry') return { status: 'not-an-enquiry', id, reason: 'Not classified as a private event enquiry.', kind };
    const date = eventDate(entry.body);
    const count = guestCount(entry.body);
    const missing = [!date && 'event date (YYYY-MM-DD)', count <= 0 && 'positive guest count'].filter(Boolean);
    if (missing.length) return {
      status: 'missing-details', id, kind, missing,
      reason: 'No reply sent; staff must verify missing information.',
      draft: 'Thank you for your enquiry. Could you confirm ' + missing.join(' and ') + '? Our team will review your request.'
    };
    return {
      status: 'ready-for-human-review', id, kind, date, guestCount: count,
      draft: `Thank you for your enquiry for ${count} guests on ${date}. Our events team will check availability and respond.`,
      reason: 'Draft prepared for staff approval; no email sent.'
    };
  }

  function processMenu(entry, processedIds) {
    const id = clean(entry.id);
    if (!id) return { status: 'needs-review', reason: 'Missing message identifier; cannot safely check duplicates.' };
    if (processedIds.has(id)) return { status: 'duplicate', id, reason: 'Message ID already processed — no new row.' };
    const fields = entry.fields ?? {};
    const missing = ['guestName', 'starter', 'main', 'dessert'].filter((k) => !clean(fields[k]));
    if (missing.length) return { status: 'missing-details', id, missing, reason: 'Incomplete menu selection — human follow-up required; no row recorded.' };
    const safe = {
      guestName: spreadsheetSafe(oneLine(fields.guestName)),
      starter: spreadsheetSafe(oneLine(fields.starter)),
      main: spreadsheetSafe(oneLine(fields.main)),
      dessert: spreadsheetSafe(oneLine(fields.dessert)),
      dietary: spreadsheetSafe(clean(fields.dietary) || 'Not stated')
    };
    return {
      status: 'recorded-for-demo', id, row: safe,
      reason: 'Fictional row stored in this browser session only; no external spreadsheet updated.'
    };
  }

  return { spreadsheetSafe, category, eventDate, guestCount, processEnquiry, processMenu };
});
