(function () {
  'use strict';
  const api = window.HospitalityDemo;
  const $ = (id) => document.getElementById(id);
  const scenarios = {
    enquiry: [
      { label: 'Complete enquiry — ready for staff review', id: 'demo-enquiry-001', subject: 'Private dining enquiry — fictional team celebration', body: 'Hello, could I enquire about a private dinner for 24 guests on 2027-03-18? Thank you.' },
      { label: 'Incomplete enquiry — ask for details', id: 'demo-enquiry-002', subject: 'Private dinner availability', body: 'Hello, we would like a private dinner for our group. Please send options.' },
      { label: 'Administrative email — routed away', id: 'demo-enquiry-003', subject: 'Supplier invoice — sample only', body: 'Please see our invented invoice.' }
    ],
    menu: [
      { label: 'Complete fictional menu response', id: 'demo-menu-001', fields: { guestName: 'Taylor Rivers', starter: 'Roasted tomato soup', main: 'Wild mushroom risotto', dessert: 'Lemon sorbet', dietary: 'Vegetarian preference — confirm with the guest' } },
      { label: 'Missing main course — flag for follow-up', id: 'demo-menu-002', fields: { guestName: 'Alex Rowan', starter: 'Roasted tomato soup', main: '', dessert: 'Chocolate mousse', dietary: 'Not stated' } },
      { label: 'Formula-like input — escape safely', id: 'demo-menu-003', fields: { guestName: '=HYPERLINK("https://example.test","Test")', starter: 'Garden salad', main: 'Pasta primavera', dessert: 'Fruit plate', dietary: 'Not stated' } }
    ]
  };
  let mode = 'enquiry';
  const seen = { enquiry: new Set(), menu: new Set() };
  const log = [];

  function fillScenario() {
    const sample = scenarios[mode][Number($('scenario').value)] || scenarios[mode][0];
    $('message-id').value = sample.id;
    if (mode === 'enquiry') {
      $('subject').value = sample.subject;
      $('message-body').value = sample.body;
    } else {
      $('guest-name').value = sample.fields.guestName;
      $('starter').value = sample.fields.starter;
      $('main-course').value = sample.fields.main;
      $('dessert').value = sample.fields.dessert;
      $('dietary').value = sample.fields.dietary;
    }
    resetResult();
  }

  function resetResult() {
    $('result-empty').hidden = false;
    $('result-filled').hidden = true;
  }

  function setMode(next) {
    mode = next;
    const isEnquiry = next === 'enquiry';
    $('enquiry-fields').hidden = !isEnquiry;
    $('menu-fields').hidden = isEnquiry;
    $('tab-enquiry').classList.toggle('active', isEnquiry);
    $('tab-menu').classList.toggle('active', !isEnquiry);
    $('tab-enquiry').setAttribute('aria-selected', String(isEnquiry));
    $('tab-menu').setAttribute('aria-selected', String(!isEnquiry));
    $('scenario').replaceChildren();
    scenarios[mode].forEach((s, i) => {
      const opt = document.createElement('option');
      opt.value = String(i);
      opt.textContent = s.label;
      $('scenario').appendChild(opt);
    });
    fillScenario();
  }

  function appendLog(id, status) {
    log.unshift({ id, status, type: mode });
    $('event-count').textContent = `${log.length} event${log.length === 1 ? '' : 's'}`;
    $('log-rows').replaceChildren();
    log.forEach((event, i) => {
      const tr = document.createElement('tr');
      const cells = [String(log.length - i), event.id || 'No identifier', event.type === 'enquiry' ? 'Enquiry' : 'Menu response', event.status.replaceAll('-', ' ')];
      cells.forEach((txt, c) => {
        const td = document.createElement('td');
        td.textContent = txt;
        if (c === 3) td.className = `outcome ${/ready|recorded/.test(event.status) ? 'ok' : /missing|needs/.test(event.status) ? 'warn' : 'neutral'}`;
        tr.appendChild(td);
      });
      $('log-rows').appendChild(tr);
    });
  }

  function renderResult(result) {
    $('result-empty').hidden = true;
    $('result-filled').hidden = false;
    const status = result.status;
    const pill = $('result-status');
    pill.textContent = status.replaceAll('-', ' ');
    pill.className = `status-pill ${/missing|needs/.test(status) ? 'warning' : /duplicate|not-an-enquiry/.test(status) ? 'neutral' : ''}`;
    $('result-summary').textContent = {
      'ready-for-human-review': 'A complete enquiry can be prepared for staff review.',
      'recorded-for-demo': 'This fictional response passed validation.',
      'missing-details': 'Important information is missing.',
      'duplicate': 'Duplicate detected; no second record created.',
      'not-an-enquiry': 'The message is outside the event-enquiry route.',
      'needs-review': 'The message needs manual attention.'
    }[status] || 'Review the result.';
    $('result-reason').textContent = result.reason || 'No automatic action taken.';
    const display = result.row ? result.row : result.draft ? { draft_for_staff_review: result.draft, ...result.date ? {event_date: result.date, guest_count: result.guestCount} : {} } : result.missing ? { required: result.missing } : { status, type: result.kind || mode };
    $('result-output').textContent = JSON.stringify(display, null, 2);
  }

  function processCurrent() {
    const id = $('message-id').value.trim();
    const result = mode === 'enquiry'
      ? api.processEnquiry({ id, subject: $('subject').value, body: $('message-body').value }, seen.enquiry)
      : api.processMenu({ id, fields: { guestName: $('guest-name').value, starter: $('starter').value, main: $('main-course').value, dessert: $('dessert').value, dietary: $('dietary').value } }, seen.menu);
    if (['ready-for-human-review', 'recorded-for-demo'].includes(result.status)) seen[mode].add(id);
    renderResult(result);
    appendLog(id, result.status);
  }

  function clearSession() {
    seen.enquiry.clear(); seen.menu.clear(); log.length = 0;
    $('log-rows').replaceChildren();
    const tr = document.createElement('tr'), td = document.createElement('td');
    td.colSpan = 4; td.textContent = 'No messages processed. All scenarios are fictitious.'; td.className = 'empty-log';
    tr.appendChild(td); $('log-rows').appendChild(tr);
    $('event-count').textContent = '0 events';
    resetResult();
  }

  $('tab-enquiry').addEventListener('click', () => setMode('enquiry'));
  $('tab-menu').addEventListener('click', () => setMode('menu'));
  $('scenario').addEventListener('change', fillScenario);
  $('run').addEventListener('click', processCurrent);
  $('reset').addEventListener('click', resetResult);
  $('clear-log').addEventListener('click', clearSession);
  setMode('enquiry');
})();
