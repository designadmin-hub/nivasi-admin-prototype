// Shared state for the admin prototype: the saved provider, the Edit draft, the route and small UI flags.
// Every change goes through S.update(), which re-renders the app.
const clone = (o) => JSON.parse(JSON.stringify(o));
const pad2 = (n) => String(n).padStart(2, '0');

const S = {
  saved: clone(D.PROVIDER),
  draft: null,          // copy of saved while the Edit form is open
  errors: {},           // field key -> message, set when Save finds problems
  route: 'view',        // view | edit | hours
  toast: null,          // { text, kind }
  proto: false,         // prototype panel open
  ordersOpen: null,     // picker to open in Orders & delivery (from the AP4 shortcut)
  hoursInit: null,      // { hours, picker } to open Set Business Hours with (from a shortcut)
  render: () => {},

  update(patch) {
    Object.assign(S, patch || {});
    S.render();
  },

  say(text, kind) {
    clearTimeout(S._toastTimer);
    S.update({ toast: { text, kind: kind || 'info', id: Date.now() } });
    S._toastTimer = setTimeout(() => S.update({ toast: null }), 2800);
  },

  ensureDraft() {
    if (!S.draft) S.draft = clone(S.saved);
    return S.draft;
  },

  setDraft(patch) {
    const d = S.ensureDraft();
    Object.assign(d, patch);
    const errors = Object.assign({}, S.errors);
    Object.keys(patch).forEach((k) => delete errors[k]);
    if ('allowOrder' in patch || 'allowPre' in patch) delete errors._orders;
    if ('durH' in patch || 'durM' in patch || 'allowOrder' in patch) delete errors._dur;
    S.update({ errors });
  },

  validate(d) {
    const errors = {};
    D.REQUIRED.forEach(([k, msg]) => { if (!String(d[k] || '').trim()) errors[k] = msg; });
    if (!d.allowOrder && !d.allowPre) errors._orders = 'Tick Allow Order, Allow Pre-order or both.';
    if (d.allowOrder && (Number(d.durH) || 0) * 60 + (Number(d.durM) || 0) < 15) errors._dur = 'Delivery duration must be at least 15 minutes.';
    return errors;
  },

  save() {
    const d = S.ensureDraft();
    const errors = S.validate(d);
    const n = Object.keys(errors).length;
    if (n) {
      S.update({ errors });
      S.say(n === 1 ? 'Fix 1 field to save.' : 'Fix ' + n + ' fields to save.', 'error');
      const first = Object.keys(errors)[0];
      const el = document.getElementById(first.startsWith('_') ? 'orders' : 'f-' + first);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        if (el.focus && !first.startsWith('_')) setTimeout(() => el.focus({ preventScroll: true }), 350);
      }
      return;
    }
    S.saved = clone(d);
    S.draft = null;
    S.errors = {};
    location.hash = 'view';
    S.say('Saved ' + (S.saved.businessName || 'service provider') + '.', 'ok');
  }
};

// ---- formatting shared by View and Edit ----
const F = {};
F.time = (t) => {
  const tt = ((t % 1440) + 1440) % 1440;
  let h = Math.floor(tt / 60);
  const ap = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12;
  return pad2(h) + ':' + pad2(tt % 60) + ' ' + ap;
};
F.dur = (h, m) => [h ? h + ' h' : '', m ? m + ' min' : ''].filter(Boolean).join(' ') || '0 min';
F.phone = (p) => {
  const d = String(p || '').replace(/\D/g, '');
  return d.length === 10 ? '+91-' + d.slice(0, 5) + '-' + d.slice(5) : (d ? '+91-' + d : '');
};

// Business hours as short lines, grouping neighbouring days that share the same timings.
F.hoursLines = (hours) => {
  if (!hours) return ['Not set'];
  if (hours.allDay) return ['Open 24/7'];
  const SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const key = (d) => (d.open && d.slots.length ? d.slots.map((x) => F.time(x.s) + ' to ' + F.time(x.e)).join(', ') : 'Closed');
  const keys = hours.days.map(key);
  if (keys.every((k) => k === 'Closed')) return ['Closed every day'];
  if (keys.every((k) => k === keys[0])) return ['Every day · ' + keys[0]];
  const lines = [];
  let i = 0;
  while (i < 7) {
    let j = i;
    while (j + 1 < 7 && keys[j + 1] === keys[i]) j++;
    lines.push((i === j ? SHORT[i] : SHORT[i] + '–' + SHORT[j]) + ' · ' + keys[i]);
    i = j + 1;
  }
  return lines;
};

// Display strings for the View screen.
F.view = (p) => {
  const name = [p.namePrefix, p.firstName, p.lastName, p.nameSuffix].filter(Boolean).join(' ');
  const yn = (b) => (b ? 'Yes' : 'No');
  const esc = (n) => {
    const ph = F.phone(p['esc' + n + 'Phone']);
    const nm = p['esc' + n + 'Name'];
    return [ph, nm].filter(Boolean).join(' · ');
  };
  let acceptText = 'Not used: Allow Pre-order is off';
  if (p.allowPre) {
    if (p.accept === 'auto') acceptText = 'Auto Accept Orders';
    else if (p.accept === 'within') acceptText = 'Accept Orders Within ' + p.wH + ' h ' + p.wM + ' min of Placement';
    else acceptText = 'Accept Orders ' + p.bH + ' h ' + p.bM + ' min before Delivery Start Time';
  }
  return Object.assign({}, p, {
    fullName: name,
    phoneText: F.phone(p.phone),
    summaryLine: [name, F.phone(p.phone), p.address].filter(Boolean).join(' · '),
    durationText: p.allowOrder ? p.durH + ' h ' + p.durM + ' min' : 'Not used: Allow Order is off',
    acceptText,
    esc1Text: esc(1), esc2Text: esc(2), esc3Text: esc(3),
    serviceLocation: [p.premises ? 'Premises' : '', p.home ? 'Home' : ''].filter(Boolean).join(', '),
    residesText: p.resides === 'yes' ? 'Yes' : 'No',
    referAnonText: yn(p.referAnon),
    referAvailedText: yn(p.referAvailed),
    prepayText: p.prepay ? 'On' : 'Off'
  });
};
