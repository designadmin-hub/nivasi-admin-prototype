// Nivasi admin prototype. Built by tools/build.py from src/.
const { html, render, Component } = htmPreact;
const T = {};
const SC = {};

// ---- src/data.js
// Sample service provider for the prototype. The contact details are made up.
// Allow Pre-order and Order Acceptance are new fields; their starting values are the canvas demo state.
const D = {};

D.DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

D.everyDay = (s, e) => D.DAYS.map((name) => ({ name, open: true, slots: [{ s, e }] }));

D.PROVIDER = {
  status: 'active',
  // Profile
  namePrefix: 'Mrs', nameSuffix: '', firstName: 'Shraddha', lastName: 'Bakery', countryCode: 'IN (+91)',
  phone: '9876543210', email: '', title: 'Bakery', language: 'English',
  // Business
  businessName: 'Shraddha Bakery', businessType: 'Products & Services', serviceCategory: 'Property',
  productCategory: 'Miscellaneous', specialBadge: '', social: '', priceStart: '', priceEnd: '', description: 'Bakery',
  photo: 'img/829ea234103049568d5ef68e2f22c27e.jpg',
  subcats: ['Breads', 'Burgers (Photo)', 'Chocolates&Confectionery', 'Cheesecakes (Photo)', 'Classic Range Cakes', 'Club Sandwiches',
    'Cold Coffee', 'Cold Coffee (Photo)', 'Egg Specials', 'Gelato', 'Hot Coffee', 'Iced Teas', 'Luxury Range Cakes', 'Milkshakes',
    'Milkshakes (Photo)', 'Muffins', 'Pancakes & French Toasts', 'Pasta', 'Pastries', 'Pizza', 'Salads', 'Savouries', 'Short Eats',
    'Signature Cakes (Photo)', 'Sodas', 'Student Special', 'Tea & Hot Chocolate', 'Tea Cakes', 'Cookies'],
  preSubcats: [],   // pre-order sub-categories are a new, separate list; none exist yet
  // Location
  address: 'Siruseri', lat: '75', lng: '74', locationUrl: 'https://maps.google.com/?q=Siruseri',
  hours: { allDay: false, days: D.everyDay(600, 1200) },
  premises: true, home: false, resides: 'no',
  // Referral
  referredBy: 'Sample Resident | Block A | 101', referAnon: false, referAvailed: false,
  // Orders & delivery
  allowOrder: true, allowPre: true, durH: 27, durM: 10, longDur: true, repeatEsc: false,
  accept: 'before', wH: 1, wM: 0, bH: 1, bM: 0,
  orderPosition: '#3', minOrder: '', deliveryFee: '', imd: true,
  // Payments
  upi: 'SAMPLE.VENDOR@UPI', qr: null, prepay: false,
  // More settings
  masking: false, hiddenPrice: false, specialTnc: false, foodType: false,
  // Escalation phones
  esc1Phone: '', esc1Name: '', esc2Phone: '', esc2Name: '', esc3Phone: '', esc3Name: '',
  // Documents
  tnc: '20261130_061232_Shraddha_Bakery_Shraddha Bakery_TNC.pdf', approval: '',
  // Private notes
  notes: 'Sample private note for the prototype.'
};

// Required fields (marked * on the form) and the message shown when one is empty.
D.REQUIRED = [
  ['firstName', 'Enter a first name.'], ['lastName', 'Enter a last name.'], ['phone', 'Enter a phone number.'],
  ['title', 'Enter a title.'], ['businessName', 'Enter a business name.'], ['description', 'Enter a description.'],
  ['address', 'Enter an address.'], ['lat', 'Enter a latitude.'], ['lng', 'Enter a longitude.'],
  ['locationUrl', 'Enter a location URL.'], ['orderPosition', 'Enter an order position.']
];

// Prototype shortcuts: the canvas states AP1–AP4 and the business-hours examples.
D.ORDER_STATES = [
  { id: 'ap1', label: 'Both allowed, accept 1 h before delivery start', set: { allowOrder: true, allowPre: true, accept: 'before', bH: 1, bM: 0 } },
  { id: 'ap2', label: 'Pre-order only, auto accept', set: { allowOrder: false, allowPre: true, accept: 'auto' } },
  { id: 'ap3', label: 'Regular orders only', set: { allowOrder: true, allowPre: false } },
  { id: 'ap4', label: 'Accept within 2 h 30 min, minutes picker open', set: { allowOrder: true, allowPre: true, accept: 'within', wH: 2, wM: 30 }, open: 'w-m' }
];
// Example pre-order sub-categories (canvas SC2 and SP1b): three names copied from the regular list, not real data.
D.EXAMPLE_PRE_SUBCATS = ['Classic Range Cakes', 'Luxury Range Cakes', 'Signature Cakes (Photo)'];
D.HOURS_STATES = [
  { id: 'bh1', label: 'Every day 10:00 AM to 08:00 PM', hours: () => ({ allDay: false, days: D.everyDay(600, 1200) }) },
  { id: 'bh2', label: 'Sunday closed, Saturday two timings', hours: () => {
    const days = D.everyDay(600, 1200);
    days[0].open = false;
    days[6].slots = [{ s: 600, e: 780 }, { s: 960, e: 1260 }];
    return { allDay: false, days };
  } },
  { id: 'bh3', label: 'Timing errors block Save', hours: () => {
    const days = D.everyDay(600, 1200);
    days[3].slots = [{ s: 600, e: 540 }];
    days[5].slots = [{ s: 600, e: 1200 }, { s: 1080, e: 1320 }];
    return { allDay: false, days };
  } },
  { id: 'bh4', label: 'Available 24/7', hours: () => ({ allDay: true, days: D.everyDay(600, 1200) }) },
  { id: 'bh5', label: 'Time picker open', hours: () => ({ allDay: false, days: D.everyDay(600, 1200) }), picker: { d: 1, i: 0, f: 'e' } }
];

// ---- src/store.js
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

// ---- src/templates/edit.js
// Generated from design-source/SP-Edit.dc.html by tools/convert.py, then edited by hand.
T.edit = function (V) {
  const { imports, subcats, yes, f, c, nav, name, title, save, hoursLines, photo, pickPhoto, qr, pickQr, tnc, viewTnc, deleteTnc, approval, pickApproval, deleteApproval, files } = V;
  return html`<div style="min-height: 100vh; display: flex; flex-wrap: wrap; align-items: stretch; background: #F2F5F8; color: #003350; font-family: 'DM Sans', system-ui, -apple-system, 'Segoe UI', sans-serif">

<aside style="flex: 1 1 264px; box-sizing: border-box; display: flex; flex-direction: column; gap: 20px; padding: 20px 16px; background: #FFFFFF; border-right: 1px solid #E3E9EE">
<div style="display: flex; align-items: center; height: 44px; padding: 0 8px"><img src="img/020255d0e8cea355dda4b470cdcf6710.png" alt="Nivasi" style="height: 30px; width: auto" /></div>
<nav aria-label="Admin" style="display: flex; flex-direction: column; gap: 2px">
<a href="#" style="display: flex; align-items: center; gap: 12px; height: 44px; padding: 0 12px; border-radius: 12px; color: #3E5566; font-size: 14.5px; font-weight: 600; text-decoration: none; white-space: nowrap"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5B6E7C" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="7" height="9" x="3" y="3" rx="1"></rect><rect width="7" height="5" x="14" y="3" rx="1"></rect><rect width="7" height="9" x="14" y="12" rx="1"></rect><rect width="7" height="5" x="3" y="16" rx="1"></rect></svg>Dashboard</a>
<a href="#" style="display: flex; align-items: center; gap: 12px; height: 44px; padding: 0 12px; border-radius: 12px; color: #3E5566; font-size: 14.5px; font-weight: 600; text-decoration: none; white-space: nowrap"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5B6E7C" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>Residents</a>
<a href="#providers" aria-current="page" style="display: flex; align-items: center; gap: 12px; height: 44px; padding: 0 10px 0 12px; border-radius: 12px; background: #DCE6EE; color: #003350; font-size: 14.5px; font-weight: 700; text-decoration: none; white-space: nowrap"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#003350" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg>Service Providers<span style="margin-left: auto; min-width: 20px; height: 20px; box-sizing: border-box; padding: 0 6px; border-radius: 999px; background: #E14062; color: #FFFFFF; font-size: 11px; font-weight: 800; display: inline-flex; align-items: center; justify-content: center">99+</span></a>
<a href="#" style="display: flex; align-items: center; gap: 12px; height: 44px; padding: 0 12px; border-radius: 12px; color: #3E5566; font-size: 14.5px; font-weight: 600; text-decoration: none; white-space: nowrap"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5B6E7C" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path><path d="m12 6.5 1.2 2.4 2.6.4-1.9 1.8.5 2.6-2.4-1.3-2.4 1.3.5-2.6-1.9-1.8 2.6-.4z"></path></svg>Review Management</a>
<a href="#" style="display: flex; align-items: center; gap: 12px; height: 44px; padding: 0 12px; border-radius: 12px; color: #3E5566; font-size: 14.5px; font-weight: 600; text-decoration: none; white-space: nowrap"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5B6E7C" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><path d="M3 6h18"></path><path d="M16 10a4 4 0 0 1-8 0"></path></svg>Buy & Sell</a>
<a href="#" style="display: flex; align-items: center; gap: 12px; height: 44px; padding: 0 12px; border-radius: 12px; color: #3E5566; font-size: 14.5px; font-weight: 600; text-decoration: none; white-space: nowrap"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5B6E7C" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"></path><path d="M14 2v4a2 2 0 0 0 2 2h4"></path><path d="M10 9H8"></path><path d="M16 13H8"></path><path d="M16 17H8"></path></svg>Reports</a>
<a href="#" style="display: flex; align-items: center; gap: 12px; height: 44px; padding: 0 12px; border-radius: 12px; color: #3E5566; font-size: 14.5px; font-weight: 600; text-decoration: none; white-space: nowrap"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5B6E7C" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"></path><rect x="6" y="14" width="12" height="8" rx="1"></rect></svg>Print Pin</a>
<a href="#" style="display: flex; align-items: center; gap: 12px; height: 44px; padding: 0 12px; border-radius: 12px; color: #3E5566; font-size: 14.5px; font-weight: 600; text-decoration: none; white-space: nowrap"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5B6E7C" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 2v2"></path><path d="M7 22v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2"></path><path d="M8 2v2"></path><circle cx="12" cy="11" r="3"></circle><rect x="3" y="4" width="18" height="18" rx="2"></rect></svg>Preboard Phone numbers</a>
<a href="#" style="display: flex; align-items: center; gap: 12px; height: 44px; padding: 0 12px; border-radius: 12px; color: #3E5566; font-size: 14.5px; font-weight: 600; text-decoration: none; white-space: nowrap"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5B6E7C" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.268 21a2 2 0 0 0 3.464 0"></path><path d="M22 8c0-2.3-.8-4.3-2-6"></path><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"></path><path d="M4 2C2.8 3.7 2 5.7 2 8"></path></svg>Push Notification</a>
<button type="button" aria-expanded="false" style="display: flex; align-items: center; gap: 12px; width: 100%; height: 44px; padding: 0 12px; border: 0; border-radius: 12px; background: none; color: #3E5566; font-size: 14.5px; font-weight: 600; text-align: left; white-space: nowrap"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5B6E7C" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z"></path><rect x="3" y="14" width="7" height="7" rx="1"></rect><circle cx="17.5" cy="17.5" r="3.5"></circle></svg>Categories<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5B6E7C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="margin-left: auto"><path d="m6 9 6 6 6-6"></path></svg></button>
<a href="#" style="display: flex; align-items: center; gap: 12px; height: 44px; padding: 0 12px; border-radius: 12px; color: #3E5566; font-size: 14.5px; font-weight: 600; text-decoration: none; white-space: nowrap"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5B6E7C" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"></path></svg>Special Badge</a>
<button type="button" aria-expanded="false" style="display: flex; align-items: center; gap: 12px; width: 100%; height: 44px; padding: 0 12px; border: 0; border-radius: 12px; background: none; color: #3E5566; font-size: 14.5px; font-weight: 600; text-align: left; white-space: nowrap"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5B6E7C" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"></path><circle cx="7.5" cy="7.5" r=".5"></circle></svg>Offer Management<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5B6E7C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="margin-left: auto"><path d="m6 9 6 6 6-6"></path></svg></button>
</nav>
<div style="margin-top: auto; display: flex; flex-direction: column; gap: 12px; padding-top: 16px; border-top: 1px solid #EDF1F4">
<div style="height: 36px; display: flex; align-items: center; justify-content: center; border: 1px dashed #C9D5DD; border-radius: 10px; font-size: 12.5px; font-weight: 600; color: #5B6E7C; white-space: nowrap">[ekam illam logo]</div>
<div style="display: flex; align-items: center; gap: 10px; padding-left: 4px">
<span style="width: 36px; height: 36px; flex: none; border-radius: 50%; background: #EEF3F7; display: flex; align-items: center; justify-content: center"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#003350" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4.5"></circle><path d="M20 21a8 8 0 0 0-16 0"></path></svg></span>
<span style="flex: 1; min-width: 0; font-size: 13.5px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">admin@example.com</span>
<button type="button" aria-label="Log out" style="width: 44px; height: 44px; flex: none; border: 0; border-radius: 12px; background: none; color: #3E5566; display: flex; align-items: center; justify-content: center; padding: 0"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><path d="m16 17 5-5-5-5"></path><path d="M21 12H9"></path></svg></button>
</div>
</div>
</aside>

<main style="flex: 999 1 560px; min-width: 0; box-sizing: border-box; padding: 24px 32px 40px; display: flex; flex-direction: column; gap: 20px">

<nav aria-label="Breadcrumb" style="display: flex; align-items: center; gap: 6px; font-size: 13.5px; font-weight: 600; color: #3E5566; white-space: nowrap"><a href="#providers" style="display: inline-flex; align-items: center; gap: 4px; color: #003350; text-decoration: none"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"></path></svg>Service Providers</a><span aria-hidden="true" style="color: #B3C2CB">/</span><a href="#view" style="color: #003350; text-decoration: none">${name}</a><span aria-hidden="true" style="color: #B3C2CB">/</span><span aria-current="page">Edit</span></nav>

<header style="display: flex; flex-wrap: wrap; align-items: center; gap: 12px 16px">
<div style="display: flex; flex-direction: column; gap: 2px; margin-right: auto; min-width: 0">
<h1 style="margin: 0; font-size: 28px; font-weight: 700; letter-spacing: -0.02em; white-space: nowrap">${title}</h1>
<span style="font-size: 13.5px; color: #3E5566; white-space: nowrap">Fields marked <span style="color: #A81433; font-weight: 700">*</span> are required.</span>
</div>
<a href="#view" style="display: inline-flex; align-items: center; height: 44px; box-sizing: border-box; padding: 0 18px; border: 1px solid #C9D5DD; border-radius: 12px; background: #FFFFFF; color: #003350; font-size: 14.5px; font-weight: 700; text-decoration: none; white-space: nowrap">Cancel</a>
<button type="button" onClick=${save} style="height: 44px; padding: 0 22px; border: 0; border-radius: 12px; background: #003350; color: #FFFFFF; font-size: 14.5px; font-weight: 700; white-space: nowrap">Save</button>
</header>

<nav aria-label="Form sections" class="form-tabs" style="position: sticky; top: env(safe-area-inset-top, 0px); z-index: 5; display: flex; flex-wrap: wrap; gap: 6px; padding: 6px; background: #FFFFFF; border: 1px solid #E3E9EE; border-radius: 14px; box-shadow: 0 6px 18px rgba(0, 51, 80, 0.08)">
<a href="#profile" style=${nav.profile}>Profile</a>
<a href="#business" style=${nav.business}>Business</a>
<a href="#location" style=${nav.location}>Location</a>
<a href="#referral" style=${nav.referral}>Referral</a>
<a href="#orders" style=${nav.orders}>Orders & delivery<span style="width: 6px; height: 6px; border-radius: 50%; background: #29B8E5"></span></a>
<a href="#subcategories" style=${nav.subcategories}>Sub-categories<span style="width: 6px; height: 6px; border-radius: 50%; background: #29B8E5"></span></a>
<a href="#payments" style=${nav.payments}>Payments</a>
<a href="#settings" style=${nav.settings}>More settings</a>
<a href="#escalation" style=${nav.escalation}>Escalation phones</a>
<a href="#documents" style=${nav.documents}>Documents</a>
<a href="#notes" style=${nav.notes}>Private notes</a>
</nav>

<section id="profile" aria-labelledby="e-profile" style="display: flex; flex-direction: column; gap: 18px; padding: 24px; background: #FFFFFF; border: 1px solid #E3E9EE; border-radius: 16px">
<h2 id="e-profile" style="margin: 0; font-size: 20px; font-weight: 700; letter-spacing: -0.01em">Profile</h2>
<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 16px">
<div style="display: flex; flex-direction: column; gap: 6px; min-width: 0"><span style="font-size: 13px; font-weight: 700; color: #3E5566; white-space: nowrap">Name Prefix <span style="color: #A81433">*</span></span><button type="button" data-noop="list" aria-haspopup="listbox" aria-label="Name Prefix: Mrs" style="display: flex; align-items: center; gap: 8px; height: 44px; box-sizing: border-box; padding: 0 12px 0 14px; border: 1px solid #C9D5DD; border-radius: 12px; background: #FFFFFF; color: #003350; font-size: 14.5px; font-weight: 600; text-align: left; min-width: 0"><span style="flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">Mrs</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#5B6E7C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg></button></div>
<label style="display: flex; flex-direction: column; gap: 6px; min-width: 0"><span style="font-size: 13px; font-weight: 700; color: #3E5566; white-space: nowrap">Name Suffix</span><input id="f-nameSuffix" placeholder="Name Suffix" value=${f.nameSuffix.value} onInput=${f.nameSuffix.onInput} style="height: 44px; box-sizing: border-box; padding: 0 14px; border: 1px solid ${f.nameSuffix.bd}; border-radius: 12px; background: #FFFFFF; font-family: inherit; font-size: 14.5px; color: #003350; outline: none; min-width: 0" />${f.nameSuffix.err}</label>
<label style="display: flex; flex-direction: column; gap: 6px; min-width: 0"><span style="font-size: 13px; font-weight: 700; color: #3E5566; white-space: nowrap">First Name <span style="color: #A81433">*</span></span><input id="f-firstName" value=${f.firstName.value} onInput=${f.firstName.onInput} style="height: 44px; box-sizing: border-box; padding: 0 14px; border: 1px solid ${f.firstName.bd}; border-radius: 12px; background: #FFFFFF; font-family: inherit; font-size: 14.5px; color: #003350; outline: none; min-width: 0" />${f.firstName.err}</label>
<label style="display: flex; flex-direction: column; gap: 6px; min-width: 0"><span style="font-size: 13px; font-weight: 700; color: #3E5566; white-space: nowrap">Last Name <span style="color: #A81433">*</span></span><input id="f-lastName" value=${f.lastName.value} onInput=${f.lastName.onInput} style="height: 44px; box-sizing: border-box; padding: 0 14px; border: 1px solid ${f.lastName.bd}; border-radius: 12px; background: #FFFFFF; font-family: inherit; font-size: 14.5px; color: #003350; outline: none; min-width: 0" />${f.lastName.err}</label>
<div style="display: flex; flex-direction: column; gap: 6px; min-width: 0"><span style="font-size: 13px; font-weight: 700; color: #3E5566; white-space: nowrap">Country Code</span><button type="button" disabled=${yes} aria-label="Country Code: IN (+91)" style="display: flex; align-items: center; gap: 8px; height: 44px; box-sizing: border-box; padding: 0 12px 0 14px; border: 1px solid #E3E9EE; border-radius: 12px; background: #F2F5F8; color: #5B6E7C; font-size: 14.5px; font-weight: 600; text-align: left; min-width: 0; cursor: default"><span style="flex: 1; min-width: 0; white-space: nowrap">IN (+91)</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#B3C2CB" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg></button></div>
<label style="display: flex; flex-direction: column; gap: 6px; min-width: 0"><span style="font-size: 13px; font-weight: 700; color: #3E5566; white-space: nowrap">Phone <span style="color: #A81433">*</span></span><input id="f-phone" inputmode="tel" value=${f.phone.value} onInput=${f.phone.onInput} style="height: 44px; box-sizing: border-box; padding: 0 14px; border: 1px solid ${f.phone.bd}; border-radius: 12px; background: #FFFFFF; font-family: inherit; font-size: 14.5px; color: #003350; outline: none; min-width: 0; font-variant-numeric: tabular-nums" />${f.phone.err}</label>
<label style="display: flex; flex-direction: column; gap: 6px; min-width: 0"><span style="font-size: 13px; font-weight: 700; color: #3E5566; white-space: nowrap">Email</span><input id="f-email" type="email" placeholder="Email" value=${f.email.value} onInput=${f.email.onInput} style="height: 44px; box-sizing: border-box; padding: 0 14px; border: 1px solid ${f.email.bd}; border-radius: 12px; background: #FFFFFF; font-family: inherit; font-size: 14.5px; color: #003350; outline: none; min-width: 0" />${f.email.err}</label>
<label style="display: flex; flex-direction: column; gap: 6px; min-width: 0"><span style="font-size: 13px; font-weight: 700; color: #3E5566; white-space: nowrap">Title <span style="color: #A81433">*</span></span><input id="f-title" value=${f.title.value} onInput=${f.title.onInput} style="height: 44px; box-sizing: border-box; padding: 0 14px; border: 1px solid ${f.title.bd}; border-radius: 12px; background: #FFFFFF; font-family: inherit; font-size: 14.5px; color: #003350; outline: none; min-width: 0" />${f.title.err}</label>
<div style="display: flex; flex-direction: column; gap: 6px; min-width: 0"><span style="font-size: 13px; font-weight: 700; color: #3E5566; white-space: nowrap">Preferred Language <span style="color: #A81433">*</span></span><button type="button" data-noop="list" aria-haspopup="listbox" aria-label="Preferred Language: English" style="display: flex; align-items: center; gap: 8px; height: 44px; box-sizing: border-box; padding: 0 12px 0 14px; border: 1px solid #C9D5DD; border-radius: 12px; background: #FFFFFF; color: #003350; font-size: 14.5px; font-weight: 600; text-align: left; min-width: 0"><span style="flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">English</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#5B6E7C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg></button></div>
</div>
</section>

<section id="business" aria-labelledby="e-business" style="display: flex; flex-direction: column; gap: 18px; padding: 24px; background: #FFFFFF; border: 1px solid #E3E9EE; border-radius: 16px">
<h2 id="e-business" style="margin: 0; font-size: 20px; font-weight: 700; letter-spacing: -0.01em">Business</h2>
<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 16px">
<label style="display: flex; flex-direction: column; gap: 6px; min-width: 0"><span style="font-size: 13px; font-weight: 700; color: #3E5566; white-space: nowrap">Business Name <span style="color: #A81433">*</span></span><input id="f-businessName" value=${f.businessName.value} onInput=${f.businessName.onInput} style="height: 44px; box-sizing: border-box; padding: 0 14px; border: 1px solid ${f.businessName.bd}; border-radius: 12px; background: #FFFFFF; font-family: inherit; font-size: 14.5px; color: #003350; outline: none; min-width: 0" />${f.businessName.err}</label>
<div style="display: flex; flex-direction: column; gap: 6px; min-width: 0"><span style="font-size: 13px; font-weight: 700; color: #3E5566; white-space: nowrap">Business Type <span style="color: #A81433">*</span></span><button type="button" data-noop="list" aria-haspopup="listbox" aria-label="Business Type: Products & Services" style="display: flex; align-items: center; gap: 8px; height: 44px; box-sizing: border-box; padding: 0 12px 0 14px; border: 1px solid #C9D5DD; border-radius: 12px; background: #FFFFFF; color: #003350; font-size: 14.5px; font-weight: 600; text-align: left; min-width: 0"><span style="flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">Products & Services</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#5B6E7C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg></button></div>
<div style="display: flex; flex-direction: column; gap: 6px; min-width: 0"><span style="font-size: 13px; font-weight: 700; color: #3E5566; white-space: nowrap">Service Category <span style="color: #A81433">*</span></span><button type="button" data-noop="list" aria-haspopup="listbox" aria-label="Service Category: Property" style="display: flex; align-items: center; gap: 8px; height: 44px; box-sizing: border-box; padding: 0 12px 0 8px; border: 1px solid #C9D5DD; border-radius: 12px; background: #FFFFFF; color: #003350; font-size: 14.5px; font-weight: 600; text-align: left; min-width: 0"><span style="display: inline-flex; align-items: center; gap: 4px; height: 28px; padding: 0 6px 0 10px; border-radius: 999px; background: #EEF3F7; font-size: 13.5px; font-weight: 700; white-space: nowrap">Property<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#3E5566" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></span><span style="flex: 1"></span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#5B6E7C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg></button></div>
<div style="display: flex; flex-direction: column; gap: 6px; min-width: 0"><span style="font-size: 13px; font-weight: 700; color: #3E5566; white-space: nowrap">Product Category <span style="color: #A81433">*</span></span><button type="button" data-noop="list" aria-haspopup="listbox" aria-label="Product Category: Miscellaneous" style="display: flex; align-items: center; gap: 8px; height: 44px; box-sizing: border-box; padding: 0 12px 0 8px; border: 1px solid #C9D5DD; border-radius: 12px; background: #FFFFFF; color: #003350; font-size: 14.5px; font-weight: 600; text-align: left; min-width: 0"><span style="display: inline-flex; align-items: center; gap: 4px; height: 28px; padding: 0 6px 0 10px; border-radius: 999px; background: #EEF3F7; font-size: 13.5px; font-weight: 700; white-space: nowrap">Miscellaneous<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#3E5566" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></span><span style="flex: 1"></span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#5B6E7C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg></button></div>
<div style="display: flex; flex-direction: column; gap: 6px; min-width: 0"><span style="font-size: 13px; font-weight: 700; color: #3E5566; white-space: nowrap">Special Badge</span><button type="button" data-noop="list" aria-haspopup="listbox" aria-label="Special Badge: none selected" style="display: flex; align-items: center; gap: 8px; height: 44px; box-sizing: border-box; padding: 0 12px 0 14px; border: 1px solid #C9D5DD; border-radius: 12px; background: #FFFFFF; color: #5B6E7C; font-size: 14.5px; font-weight: 500; text-align: left; min-width: 0"><span style="flex: 1; min-width: 0; white-space: nowrap">Special Badge</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#5B6E7C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg></button></div>
<label style="display: flex; flex-direction: column; gap: 6px; min-width: 0"><span style="font-size: 13px; font-weight: 700; color: #3E5566; white-space: nowrap">Youtube / Insta link</span><input id="f-social" placeholder="Youtube / Insta link" value=${f.social.value} onInput=${f.social.onInput} style="height: 44px; box-sizing: border-box; padding: 0 14px; border: 1px solid ${f.social.bd}; border-radius: 12px; background: #FFFFFF; font-family: inherit; font-size: 14.5px; color: #003350; outline: none; min-width: 0" />${f.social.err}</label>
<label style="display: flex; flex-direction: column; gap: 6px; min-width: 0"><span style="font-size: 13px; font-weight: 700; color: #3E5566; white-space: nowrap">Service Start Price</span><input id="f-priceStart" placeholder="Enter the service starting price." value=${f.priceStart.value} onInput=${f.priceStart.onInput} style="height: 44px; box-sizing: border-box; padding: 0 14px; border: 1px solid ${f.priceStart.bd}; border-radius: 12px; background: #FFFFFF; font-family: inherit; font-size: 14.5px; color: #003350; outline: none; min-width: 0" />${f.priceStart.err}</label>
<label style="display: flex; flex-direction: column; gap: 6px; min-width: 0"><span style="font-size: 13px; font-weight: 700; color: #3E5566; white-space: nowrap">Service End Price</span><input id="f-priceEnd" placeholder="Enter the service ending price." value=${f.priceEnd.value} onInput=${f.priceEnd.onInput} style="height: 44px; box-sizing: border-box; padding: 0 14px; border: 1px solid ${f.priceEnd.bd}; border-radius: 12px; background: #FFFFFF; font-family: inherit; font-size: 14.5px; color: #003350; outline: none; min-width: 0" />${f.priceEnd.err}</label>
</div>
<div style="display: flex; flex-wrap: wrap; gap: 16px">
<label style="flex: 2 1 380px; min-width: 0; display: flex; flex-direction: column; gap: 6px"><span style="font-size: 13px; font-weight: 700; color: #3E5566; white-space: nowrap">Description <span style="color: #A81433">*</span></span><textarea id="f-description" rows="4" value=${f.description.value} onInput=${f.description.onInput} style="box-sizing: border-box; padding: 12px 14px; border: 1px solid ${f.description.bd}; border-radius: 12px; background: #FFFFFF; font-family: inherit; font-size: 14.5px; line-height: 21px; color: #003350; outline: none; resize: vertical"></textarea>${f.description.err}</label>
<div style="flex: 1 1 320px; min-width: 0; display: flex; flex-direction: column; gap: 6px"><span style="font-size: 13px; font-weight: 700; color: #3E5566; white-space: nowrap">Store photo</span><div style="display: flex; flex-wrap: wrap; align-items: center; gap: 14px; padding: 12px; border: 1px solid #E3E9EE; border-radius: 14px"><img src=${photo} alt="Current store photo" style="width: 168px; height: 70px; flex: none; object-fit: cover; border-radius: 10px" /><div style="display: flex; flex-direction: column; align-items: flex-start; gap: 6px"><button type="button" onClick=${pickPhoto} style="display: inline-flex; align-items: center; gap: 8px; height: 40px; padding: 0 14px; border: 1px solid #C9D5DD; border-radius: 12px; background: #FFFFFF; color: #003350; font-size: 14px; font-weight: 700; white-space: nowrap"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"></rect><circle cx="9" cy="9" r="2"></circle><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"></path></svg>Change photo</button><span style="font-size: 12.5px; color: #5B6E7C; white-space: nowrap">Maximum file size allowed is 5MB.</span></div></div></div>
</div>
</section>

<div style="display: flex; flex-wrap: wrap; align-items: flex-start; gap: 20px">
<section id="location" aria-labelledby="e-location" style="flex: 999 1 520px; min-width: 0; box-sizing: border-box; display: flex; flex-direction: column; gap: 18px; padding: 24px; background: #FFFFFF; border: 1px solid #E3E9EE; border-radius: 16px">
<h2 id="e-location" style="margin: 0; font-size: 20px; font-weight: 700; letter-spacing: -0.01em">Location</h2>
<label style="display: flex; flex-direction: column; gap: 6px"><span style="font-size: 13px; font-weight: 700; color: #3E5566; white-space: nowrap">Address <span style="color: #A81433">*</span></span><textarea id="f-address" rows="2" value=${f.address.value} onInput=${f.address.onInput} style="box-sizing: border-box; padding: 12px 14px; border: 1px solid ${f.address.bd}; border-radius: 12px; background: #FFFFFF; font-family: inherit; font-size: 14.5px; line-height: 21px; color: #003350; outline: none; resize: vertical"></textarea>${f.address.err}</label>
<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 16px">
<label style="display: flex; flex-direction: column; gap: 6px; min-width: 0"><span style="font-size: 13px; font-weight: 700; color: #3E5566; white-space: nowrap">Latitude <span style="color: #A81433">*</span></span><input id="f-lat" value=${f.lat.value} onInput=${f.lat.onInput} style="height: 44px; box-sizing: border-box; padding: 0 14px; border: 1px solid ${f.lat.bd}; border-radius: 12px; background: #FFFFFF; font-family: inherit; font-size: 14.5px; color: #003350; outline: none; min-width: 0" />${f.lat.err}</label>
<label style="display: flex; flex-direction: column; gap: 6px; min-width: 0"><span style="font-size: 13px; font-weight: 700; color: #3E5566; white-space: nowrap">Longitude <span style="color: #A81433">*</span></span><input id="f-lng" value=${f.lng.value} onInput=${f.lng.onInput} style="height: 44px; box-sizing: border-box; padding: 0 14px; border: 1px solid ${f.lng.bd}; border-radius: 12px; background: #FFFFFF; font-family: inherit; font-size: 14.5px; color: #003350; outline: none; min-width: 0" />${f.lng.err}</label>
</div>
<label style="display: flex; flex-direction: column; gap: 6px; min-width: 0"><span style="font-size: 13px; font-weight: 700; color: #3E5566; white-space: nowrap">Location URL <span style="color: #A81433">*</span></span><input id="f-locationUrl" value=${f.locationUrl.value} onInput=${f.locationUrl.onInput} style="height: 44px; box-sizing: border-box; padding: 0 14px; border: 1px solid ${f.locationUrl.bd}; border-radius: 12px; background: #FFFFFF; font-family: inherit; font-size: 14.5px; color: #003350; outline: none; min-width: 0" />${f.locationUrl.err}</label>
<div style="display: flex; flex-direction: column; gap: 6px"><span style="font-size: 13px; font-weight: 700; color: #3E5566; white-space: nowrap">Business hours</span><div style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px 16px; padding: 8px 8px 8px 14px; border: 1px solid #E3E9EE; border-radius: 12px; background: #F2F5F8"><span style="display: inline-flex; align-items: center; gap: 8px; font-size: 14.5px; font-weight: 700; white-space: nowrap"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#003350" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg><span style="display: flex; flex-direction: column; gap: 2px">${hoursLines.map((l) => html`<span>${l}</span>`)}</span></span><a href="#hours" style="margin-left: auto; display: inline-flex; align-items: center; height: 40px; box-sizing: border-box; padding: 0 16px; border: 1px solid #C9D5DD; border-radius: 12px; background: #FFFFFF; color: #003350; font-size: 14px; font-weight: 700; text-decoration: none; white-space: nowrap">Set Business Hours</a></div><span style="font-size: 13px; color: #5B6E7C">Also used by "Accept Orders Within" for pre-orders.</span></div>
<div style="display: flex; flex-wrap: wrap; gap: 16px 40px">
<fieldset style="margin: 0; padding: 0; border: 0; display: flex; flex-wrap: wrap; align-items: center; gap: 8px 20px"><legend style="float: left; margin-right: 8px; font-size: 13px; font-weight: 700; color: #3E5566; white-space: nowrap">Service Location <span style="color: #A81433">*</span></legend><label style="display: inline-flex; align-items: center; gap: 10px; min-height: 32px; font-size: 14.5px; font-weight: 600; white-space: nowrap; cursor: pointer"><input type="checkbox" checked=${c.premises.on} onChange=${c.premises.toggle} style="width: 18px; height: 18px; margin: 0; accent-color: #003350" />Premises</label><label style="display: inline-flex; align-items: center; gap: 10px; min-height: 32px; font-size: 14.5px; font-weight: 600; white-space: nowrap; cursor: pointer"><input type="checkbox" checked=${c.home.on} onChange=${c.home.toggle} style="width: 18px; height: 18px; margin: 0; accent-color: #003350" />Home</label></fieldset>
<fieldset style="margin: 0; padding: 0; border: 0; display: flex; flex-wrap: wrap; align-items: center; gap: 8px 20px"><legend style="float: left; margin-right: 8px; font-size: 13px; font-weight: 700; color: #3E5566; white-space: nowrap">Resides in the Community</legend><label style="display: inline-flex; align-items: center; gap: 10px; min-height: 32px; font-size: 14.5px; font-weight: 600; white-space: nowrap; cursor: pointer"><input type="radio" name="resides" checked=${c.residesYes.on} onChange=${c.residesYes.toggle} style="width: 18px; height: 18px; margin: 0; accent-color: #003350" />Yes</label><label style="display: inline-flex; align-items: center; gap: 10px; min-height: 32px; font-size: 14.5px; font-weight: 600; white-space: nowrap; cursor: pointer"><input type="radio" name="resides" checked=${c.residesNo.on} onChange=${c.residesNo.toggle} style="width: 18px; height: 18px; margin: 0; accent-color: #003350" />No</label></fieldset>
</div>
</section>

<section id="referral" aria-labelledby="e-referral" style="flex: 1 1 320px; min-width: 0; box-sizing: border-box; display: flex; flex-direction: column; gap: 18px; padding: 24px; background: #FFFFFF; border: 1px solid #E3E9EE; border-radius: 16px">
<h2 id="e-referral" style="margin: 0; font-size: 20px; font-weight: 700; letter-spacing: -0.01em">Referral</h2>
<div style="display: flex; flex-direction: column; gap: 6px; min-width: 0"><span style="font-size: 13px; font-weight: 700; color: #3E5566; white-space: nowrap">Referred By</span><button type="button" data-noop="list" aria-haspopup="listbox" aria-label="Referred By: Sample Resident | Block A | 101" style="display: flex; align-items: center; gap: 8px; height: 44px; box-sizing: border-box; padding: 0 12px 0 14px; border: 1px solid #C9D5DD; border-radius: 12px; background: #FFFFFF; color: #003350; font-size: 14.5px; font-weight: 600; text-align: left; min-width: 0"><span style="flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">Sample Resident | Block A | 101</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#5B6E7C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg></button></div>
<label style="display: flex; align-items: center; gap: 12px; min-height: 32px; font-size: 14.5px; font-weight: 600; white-space: nowrap; cursor: pointer"><input type="checkbox" checked=${c.referAnon.on} onChange=${c.referAnon.toggle} style="width: 18px; height: 18px; margin: 0; accent-color: #003350" />Refer Anonymously</label>
<label style="display: flex; align-items: center; gap: 12px; min-height: 32px; font-size: 14.5px; font-weight: 600; white-space: nowrap; cursor: pointer"><input type="checkbox" checked=${c.referAvailed.on} onChange=${c.referAvailed.toggle} style="width: 18px; height: 18px; margin: 0; accent-color: #003350" />Referrer Availed Service</label>
</section>
</div>

${imports.AdminPreorder}

${imports.Subcategories}

<div style="display: flex; flex-wrap: wrap; align-items: flex-start; gap: 20px">
<section id="payments" aria-labelledby="e-payments" style="flex: 1 1 420px; min-width: 0; box-sizing: border-box; display: flex; flex-direction: column; gap: 18px; padding: 24px; background: #FFFFFF; border: 1px solid #E3E9EE; border-radius: 16px">
<h2 id="e-payments" style="margin: 0; font-size: 20px; font-weight: 700; letter-spacing: -0.01em">Payments</h2>
<label style="display: flex; flex-direction: column; gap: 6px; min-width: 0"><span style="font-size: 13px; font-weight: 700; color: #3E5566; white-space: nowrap">UPI ID</span><input id="f-upi" value=${f.upi.value} onInput=${f.upi.onInput} style="height: 44px; box-sizing: border-box; padding: 0 14px; border: 1px solid ${f.upi.bd}; border-radius: 12px; background: #FFFFFF; font-family: inherit; font-size: 14.5px; color: #003350; outline: none; min-width: 0" />${f.upi.err}</label>
<div style="display: flex; flex-direction: column; gap: 6px"><span style="font-size: 13px; font-weight: 700; color: #3E5566; white-space: nowrap">UPI QR code</span><div style="display: flex; flex-wrap: wrap; align-items: center; gap: 14px; padding: 12px; border: 1px solid #E3E9EE; border-radius: 14px">${qr ? html`<img src=${qr} alt="UPI QR code" style="width: 72px; height: 72px; flex: none; object-fit: cover; border-radius: 12px; border: 1px solid #E3E9EE" />` : html`<span style="width: 84px; height: 84px; flex: none; border-radius: 10px; background: #F2F5F8; display: flex; align-items: center; justify-content: center"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#003350" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="5" height="5" x="3" y="3" rx="1"></rect><rect width="5" height="5" x="16" y="3" rx="1"></rect><rect width="5" height="5" x="3" y="16" rx="1"></rect><path d="M21 16h-3a2 2 0 0 0-2 2v3"></path><path d="M21 21v.01"></path><path d="M12 7v3a2 2 0 0 1-2 2H7"></path><path d="M3 12h.01"></path><path d="M12 3h.01"></path><path d="M12 16v.01"></path><path d="M16 12h1"></path><path d="M21 12v.01"></path><path d="M12 21v-1"></path></svg></span>`}<div style="display: flex; flex-direction: column; align-items: flex-start; gap: 6px"><button type="button" onClick=${pickQr} style="display: inline-flex; align-items: center; gap: 8px; height: 40px; padding: 0 14px; border: 1px solid #C9D5DD; border-radius: 12px; background: #FFFFFF; color: #003350; font-size: 14px; font-weight: 700; white-space: nowrap"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"></rect><circle cx="9" cy="9" r="2"></circle><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"></path></svg>Change image</button><span style="font-size: 12.5px; color: #5B6E7C; white-space: nowrap">Maximum file size allowed is 5MB.</span></div></div></div>
<div style="display: flex; align-items: flex-start; gap: 4px">
<label style="display: flex; align-items: flex-start; gap: 12px; cursor: pointer"><input type="checkbox" checked=${c.prepay.on} onChange=${c.prepay.toggle} style="width: 18px; height: 18px; margin: 1px 0 0; flex: none; accent-color: #003350" /><span style="display: flex; flex-direction: column; gap: 2px"><span style="font-size: 14.5px; font-weight: 600; white-space: nowrap">Activate Pre-payment</span><span style="font-size: 13px; color: #5B6E7C">Works the same for pre-orders and regular orders.</span></span></label>
<button type="button" aria-label="About Activate Pre-payment" style="width: 24px; height: 22px; flex: none; border: 0; background: none; padding: 0; color: #5B6E7C; display: inline-flex; align-items: center; justify-content: center"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg></button>
</div>
</section>

<section id="settings" aria-labelledby="e-settings" style="flex: 1 1 420px; min-width: 0; box-sizing: border-box; display: flex; flex-direction: column; gap: 14px; padding: 24px; background: #FFFFFF; border: 1px solid #E3E9EE; border-radius: 16px">
<h2 id="e-settings" style="margin: 0 0 4px; font-size: 20px; font-weight: 700; letter-spacing: -0.01em">More settings</h2>
<div style="display: flex; align-items: center; gap: 4px"><label style="display: flex; align-items: center; gap: 12px; min-height: 32px; font-size: 14.5px; font-weight: 600; white-space: nowrap; cursor: pointer"><input type="checkbox" checked=${c.masking.on} onChange=${c.masking.toggle} style="width: 18px; height: 18px; margin: 0; accent-color: #003350" />Activate Number Masking</label><button type="button" aria-label="About Activate Number Masking" style="width: 24px; height: 22px; flex: none; border: 0; background: none; padding: 0; color: #5B6E7C; display: inline-flex; align-items: center; justify-content: center"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg></button></div>
<div style="display: flex; align-items: center; gap: 4px"><label style="display: flex; align-items: center; gap: 12px; min-height: 32px; font-size: 14.5px; font-weight: 600; white-space: nowrap; cursor: pointer"><input type="checkbox" checked=${c.hiddenPrice.on} onChange=${c.hiddenPrice.toggle} style="width: 18px; height: 18px; margin: 0; accent-color: #003350" />Allow Hidden Price</label><button type="button" aria-label="About Allow Hidden Price" style="width: 24px; height: 22px; flex: none; border: 0; background: none; padding: 0; color: #5B6E7C; display: inline-flex; align-items: center; justify-content: center"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg></button></div>
<div style="display: flex; align-items: center; gap: 4px"><label style="display: flex; align-items: center; gap: 12px; min-height: 32px; font-size: 14.5px; font-weight: 600; white-space: nowrap; cursor: pointer"><input type="checkbox" checked=${c.specialTnc.on} onChange=${c.specialTnc.toggle} style="width: 18px; height: 18px; margin: 0; accent-color: #003350" />Display Special T&C for this store</label><button type="button" aria-label="About Display Special T&C for this store" style="width: 24px; height: 22px; flex: none; border: 0; background: none; padding: 0; color: #5B6E7C; display: inline-flex; align-items: center; justify-content: center"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg></button></div>
<div style="display: flex; align-items: center; gap: 4px"><label style="display: flex; align-items: center; gap: 12px; min-height: 32px; font-size: 14.5px; font-weight: 600; white-space: nowrap; cursor: pointer"><input type="checkbox" checked=${c.foodType.on} onChange=${c.foodType.toggle} style="width: 18px; height: 18px; margin: 0; accent-color: #003350" />Allow Food Type Classification</label><button type="button" aria-label="About Allow Food Type Classification" style="width: 24px; height: 22px; flex: none; border: 0; background: none; padding: 0; color: #5B6E7C; display: inline-flex; align-items: center; justify-content: center"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg></button></div>
</section>
</div>

<div style="display: flex; flex-wrap: wrap; align-items: flex-start; gap: 20px">
<section id="escalation" aria-labelledby="e-escalation" style="flex: 999 1 520px; min-width: 0; box-sizing: border-box; display: flex; flex-direction: column; gap: 18px; padding: 24px; background: #FFFFFF; border: 1px solid #E3E9EE; border-radius: 16px">
<h2 id="e-escalation" style="margin: 0; font-size: 20px; font-weight: 700; letter-spacing: -0.01em">Escalation phones</h2>
<fieldset style="margin: 0; padding: 0; border: 0; min-width: 0; display: flex; flex-direction: column; gap: 6px"><legend style="padding: 0; margin: 0 0 6px; font-size: 13px; font-weight: 700; color: #3E5566">Escalation Phone 1</legend><div style="display: grid; grid-template-columns: 132px minmax(0, 1fr) minmax(0, 1fr); gap: 10px"><button type="button" disabled=${yes} aria-label="Country Code: IN (+91)" style="display: flex; align-items: center; gap: 6px; height: 44px; box-sizing: border-box; padding: 0 10px 0 12px; border: 1px solid #E3E9EE; border-radius: 12px; background: #F2F5F8; color: #5B6E7C; font-size: 14px; font-weight: 600; text-align: left; cursor: default"><span style="flex: 1; white-space: nowrap">IN (+91)</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#B3C2CB" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg></button><input id="f-esc1Phone" aria-label="Escalation Phone 1 phone" placeholder="Phone" value=${f.esc1Phone.value} onInput=${f.esc1Phone.onInput} inputmode="tel" style="height: 44px; box-sizing: border-box; padding: 0 14px; border: 1px solid #C9D5DD; border-radius: 12px; background: #FFFFFF; font-family: inherit; font-size: 14.5px; color: #003350; outline: none; min-width: 0" /><input id="f-esc1Name" aria-label="Escalation Phone 1 name" placeholder="Name" value=${f.esc1Name.value} onInput=${f.esc1Name.onInput} style="height: 44px; box-sizing: border-box; padding: 0 14px; border: 1px solid #C9D5DD; border-radius: 12px; background: #FFFFFF; font-family: inherit; font-size: 14.5px; color: #003350; outline: none; min-width: 0" /></div></fieldset>
<fieldset style="margin: 0; padding: 0; border: 0; min-width: 0; display: flex; flex-direction: column; gap: 6px"><legend style="padding: 0; margin: 0 0 6px; font-size: 13px; font-weight: 700; color: #3E5566">Escalation Phone 2</legend><div style="display: grid; grid-template-columns: 132px minmax(0, 1fr) minmax(0, 1fr); gap: 10px"><button type="button" disabled=${yes} aria-label="Country Code: IN (+91)" style="display: flex; align-items: center; gap: 6px; height: 44px; box-sizing: border-box; padding: 0 10px 0 12px; border: 1px solid #E3E9EE; border-radius: 12px; background: #F2F5F8; color: #5B6E7C; font-size: 14px; font-weight: 600; text-align: left; cursor: default"><span style="flex: 1; white-space: nowrap">IN (+91)</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#B3C2CB" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg></button><input id="f-esc2Phone" aria-label="Escalation Phone 2 phone" placeholder="Phone" value=${f.esc2Phone.value} onInput=${f.esc2Phone.onInput} inputmode="tel" style="height: 44px; box-sizing: border-box; padding: 0 14px; border: 1px solid #C9D5DD; border-radius: 12px; background: #FFFFFF; font-family: inherit; font-size: 14.5px; color: #003350; outline: none; min-width: 0" /><input id="f-esc2Name" aria-label="Escalation Phone 2 name" placeholder="Name" value=${f.esc2Name.value} onInput=${f.esc2Name.onInput} style="height: 44px; box-sizing: border-box; padding: 0 14px; border: 1px solid #C9D5DD; border-radius: 12px; background: #FFFFFF; font-family: inherit; font-size: 14.5px; color: #003350; outline: none; min-width: 0" /></div></fieldset>
<fieldset style="margin: 0; padding: 0; border: 0; min-width: 0; display: flex; flex-direction: column; gap: 6px"><legend style="padding: 0; margin: 0 0 6px; font-size: 13px; font-weight: 700; color: #3E5566">Escalation Phone 3</legend><div style="display: grid; grid-template-columns: 132px minmax(0, 1fr) minmax(0, 1fr); gap: 10px"><button type="button" disabled=${yes} aria-label="Country Code: IN (+91)" style="display: flex; align-items: center; gap: 6px; height: 44px; box-sizing: border-box; padding: 0 10px 0 12px; border: 1px solid #E3E9EE; border-radius: 12px; background: #F2F5F8; color: #5B6E7C; font-size: 14px; font-weight: 600; text-align: left; cursor: default"><span style="flex: 1; white-space: nowrap">IN (+91)</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#B3C2CB" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg></button><input id="f-esc3Phone" aria-label="Escalation Phone 3 phone" placeholder="Phone" value=${f.esc3Phone.value} onInput=${f.esc3Phone.onInput} inputmode="tel" style="height: 44px; box-sizing: border-box; padding: 0 14px; border: 1px solid #C9D5DD; border-radius: 12px; background: #FFFFFF; font-family: inherit; font-size: 14.5px; color: #003350; outline: none; min-width: 0" /><input id="f-esc3Name" aria-label="Escalation Phone 3 name" placeholder="Name" value=${f.esc3Name.value} onInput=${f.esc3Name.onInput} style="height: 44px; box-sizing: border-box; padding: 0 14px; border: 1px solid #C9D5DD; border-radius: 12px; background: #FFFFFF; font-family: inherit; font-size: 14.5px; color: #003350; outline: none; min-width: 0" /></div></fieldset>
</section>

<section id="documents" aria-labelledby="e-documents" style="flex: 1 1 380px; min-width: 0; box-sizing: border-box; display: flex; flex-direction: column; gap: 18px; padding: 24px; background: #FFFFFF; border: 1px solid #E3E9EE; border-radius: 16px">
<h2 id="e-documents" style="margin: 0; font-size: 20px; font-weight: 700; letter-spacing: -0.01em">Documents</h2>
<div style="display: flex; flex-direction: column; gap: 6px; min-width: 0"><span style="font-size: 13px; font-weight: 700; color: #3E5566; white-space: nowrap">Terms & Conditions</span>${tnc ? html`<div style="display: flex; align-items: center; gap: 10px; min-width: 0; padding: 6px 6px 6px 12px; border: 1px solid #C9D5DD; border-radius: 12px"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#003350" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex: none"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"></path><path d="M14 2v4a2 2 0 0 0 2 2h4"></path><path d="M16 13H8"></path><path d="M16 17H8"></path></svg><span style="flex: 1; min-width: 0; font-size: 13.5px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">${tnc}</span><button type="button" aria-label="View Terms & Conditions" onClick=${viewTnc} style="width: 36px; height: 36px; flex: none; border: 0; border-radius: 10px; background: none; color: #3E5566; display: flex; align-items: center; justify-content: center; padding: 0"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path><circle cx="12" cy="12" r="3"></circle></svg></button><button type="button" aria-label="Delete Terms & Conditions" onClick=${deleteTnc} style="width: 36px; height: 36px; flex: none; border: 0; border-radius: 10px; background: none; color: #3E5566; display: flex; align-items: center; justify-content: center; padding: 0"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path></svg></button></div>` : html`<span style="font-size: 14px; font-weight: 600; color: #5B6E7C">Not uploaded</span>`}</div>
<div style="display: flex; flex-direction: column; gap: 6px"><span style="font-size: 13px; font-weight: 700; color: #3E5566; white-space: nowrap">Approval Document</span>${approval ? html`<div style="display: flex; align-items: center; gap: 10px; min-height: 48px; padding: 6px 6px 6px 14px; border: 1px solid #E3E9EE; border-radius: 12px; background: #F2F5F8"><span style="flex: 1; min-width: 0; font-size: 14px; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap">${approval}</span><button type="button" aria-label="Delete Approval Document" onClick=${deleteApproval} style="width: 40px; height: 40px; flex: none; display: inline-flex; align-items: center; justify-content: center; border: 0; border-radius: 10px; background: none; color: #A81433; cursor: pointer"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path></svg></button></div>` : html`<button type="button" onClick=${pickApproval} style="display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; height: 92px; border: 1px dashed #B3C2CB; border-radius: 12px; background: #F2F5F8; color: #003350; font-size: 14px; font-weight: 700"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" x2="12" y1="3" y2="15"></line></svg>Upload PDF</button>`}</div>
<p style="margin: 0; display: flex; align-items: center; gap: 8px; font-size: 13px; color: #3E5566"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex: none"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg>Please click 'Save' after upload.</p>
</section>
</div>

<section id="notes" aria-labelledby="e-notes" style="display: flex; flex-direction: column; gap: 14px; padding: 24px; background: #FFFFFF; border: 1px solid #E3E9EE; border-radius: 16px">
<h2 id="e-notes" style="margin: 0; display: flex; align-items: center; gap: 8px; font-size: 20px; font-weight: 700; letter-spacing: -0.01em">Private notes<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5B6E7C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg></h2>
<textarea id="f-notes" aria-labelledby="e-notes" rows="5" value=${f.notes.value} onInput=${f.notes.onInput} style="box-sizing: border-box; padding: 12px 14px; border: 1px solid #C9D5DD; border-radius: 12px; background: #FFFFFF; font-family: inherit; font-size: 14.5px; line-height: 21px; color: #003350; outline: none; resize: vertical"></textarea>
</section>

<div style="display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 12px; padding: 16px 20px; background: #FFFFFF; border: 1px solid #E3E9EE; border-radius: 16px">
<a href="#view" style="display: inline-flex; align-items: center; height: 44px; box-sizing: border-box; padding: 0 18px; border: 1px solid #C9D5DD; border-radius: 12px; background: #FFFFFF; color: #003350; font-size: 14.5px; font-weight: 700; text-decoration: none; white-space: nowrap">Cancel</a>
<button type="button" onClick=${save} style="height: 44px; padding: 0 28px; border: 0; border-radius: 12px; background: #003350; color: #FFFFFF; font-size: 14.5px; font-weight: 700; white-space: nowrap">Save</button>
</div>

${files}
</main>
</div>`;
};

// ---- src/templates/hours.js
// Generated from design-source/BusinessHours.dc.html by tools/convert.py, then edited by hand.
T.hours = function (V) {
  const { onKey, close, save, provider, dialogRef, all, allDay, copyBar, days, errText, ex, hasErr, noErr, notAll, summary, toggleAll, yes } = V;
  return html`<div class="bh-overlay" onKeyDown=${onKey} style="position: fixed; inset: 0; z-index: 50; overflow-y: auto; box-sizing: border-box; padding-block: 48px; padding-left: max(16px, env(safe-area-inset-left, 0px)); padding-right: max(16px, env(safe-area-inset-right, 0px)); color: #003350; font-family: 'DM Sans', system-ui, -apple-system, 'Segoe UI', sans-serif">
<div aria-hidden="true" onClick=${close} style="position: fixed; inset: 0; background: rgba(0, 35, 56, 0.48); animation: fade 0.18s ease-out"></div>

<div role="dialog" aria-modal="true" aria-labelledby="bh-title" tabindex="-1" ref=${dialogRef} class="bh-dialog" style="position: relative; outline: none; max-width: 1040px; margin: 0 auto; display: flex; flex-direction: column; background: #FFFFFF; border-radius: 20px; box-shadow: 0 24px 64px rgba(0, 35, 56, 0.32)">

<header style="display: flex; align-items: flex-start; gap: 16px; padding: 24px 28px 20px; border-bottom: 1px solid #EDF1F4">
<div style="display: flex; flex-direction: column; gap: 4px; min-width: 0">
<h2 id="bh-title" style="margin: 0; font-size: 22px; font-weight: 700; letter-spacing: -0.01em; white-space: nowrap">Set Business Hours</h2>
<span style="font-size: 14px; font-weight: 600; color: #3E5566; white-space: nowrap">${provider}</span>
</div>
<button type="button" aria-label="Close" onClick=${close} style="border: 0; background: none; cursor: pointer; margin-left: auto; width: 40px; height: 40px; flex: none; display: inline-flex; align-items: center; justify-content: center; border-radius: 10px; color: #3E5566"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></button>
</header>

<div style="display: flex; flex-direction: column; gap: 16px; padding: 20px 28px">

<div style="display: flex; align-items: center; gap: 14px; padding: 14px 16px; border-radius: 14px; border: 1px solid ${all.bd}; background: ${all.bg}; box-shadow: ${all.sh}">
<button type="button" role="switch" aria-checked=${all.aria} aria-labelledby="bh-247" onClick=${toggleAll} style="position: relative; width: 44px; height: 26px; flex: none; padding: 0; border: 0; border-radius: 13px; background: ${all.track}; cursor: pointer"><span style="position: absolute; top: 3px; left: ${all.knob}; width: 20px; height: 20px; border-radius: 50%; background: #FFFFFF; box-shadow: 0 1px 2px rgba(0, 35, 56, 0.3)"></span></button>
<div style="display: flex; flex-direction: column; gap: 2px; min-width: 0">
<span id="bh-247" style="font-size: 15px; font-weight: 700; white-space: nowrap">Available 24/7</span>
<span style="font-size: 13px; line-height: 18px; color: #5B6E7C">${all.help}</span>
</div>
</div>

${(notAll) ? html`
<div style="display: flex; flex-direction: column">

${(copyBar.show) ? html`
<div role="status" style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; margin-bottom: 12px; padding: 8px 8px 8px 14px; border-radius: 12px; background: #EEF3F7">
<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#003350" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex: none"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"></rect><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"></path></svg>
<span style="font-size: 13.5px; font-weight: 600">${copyBar.text}</span>
<div style="margin-left: auto; display: flex; gap: 8px">
<button type="button" onClick=${copyBar.pasteAll} style="height: 36px; padding: 0 14px; border: 1px solid #C9D5DD; border-radius: 10px; background: #FFFFFF; color: #003350; font-family: inherit; font-size: 13.5px; font-weight: 700; white-space: nowrap; cursor: pointer">Paste to all days</button>
<button type="button" onClick=${copyBar.clear} style="height: 36px; padding: 0 12px; border: 0; border-radius: 10px; background: none; color: #003350; font-family: inherit; font-size: 13.5px; font-weight: 700; white-space: nowrap; cursor: pointer">Clear</button>
</div>
</div>
` : null}

<div aria-hidden="true" class="bh-head" style="display: grid; grid-template-columns: 120px 124px minmax(0, 1fr) auto; gap: 16px; padding: 0 0 8px; font-size: 12.5px; font-weight: 700; color: #5B6E7C; white-space: nowrap">
<span>Day</span><span>Status</span><span>Timings</span><span style="width: 184px">Copy to other days</span>
</div>

${(days).map((d) => html`
<div role="group" class="bh-row" aria-label=${d.name} style="display: grid; grid-template-columns: 120px 124px minmax(0, 1fr) auto; align-items: start; gap: 16px; padding: 12px 0; border-top: 1px solid #EDF1F4">
<span style="line-height: 44px; font-size: 15px; font-weight: 700; white-space: nowrap">${d.name}</span>
<button type="button" role="switch" aria-checked=${d.ariaOpen} aria-label=${d.switchAria} onClick=${d.toggle} style="display: inline-flex; align-items: center; gap: 10px; height: 44px; padding: 0; border: 0; background: none; color: ${d.statusFg}; font-family: inherit; font-size: 14px; font-weight: 700; white-space: nowrap; cursor: pointer"><span style="position: relative; width: 40px; height: 24px; flex: none; border-radius: 12px; background: ${d.track}"><span style="position: absolute; top: 3px; left: ${d.knob}; width: 18px; height: 18px; border-radius: 50%; background: #FFFFFF; box-shadow: 0 1px 2px rgba(0, 35, 56, 0.3)"></span></span>${d.statusText}</button>

<div style="position: relative; min-width: 0; display: flex; flex-direction: column; gap: 8px">
${(d.open) ? html`
${(d.slots).map((sl) => html`
<div style="display: flex; flex-direction: column; gap: 4px">
<div class="bh-slot" style="display: flex; align-items: center; gap: 8px">
<button type="button" aria-haspopup="dialog" aria-expanded=${sl.start.expanded} aria-label=${sl.start.aria} onClick=${sl.start.toggle} style="display: inline-flex; align-items: center; justify-content: space-between; gap: 8px; width: 132px; height: 44px; box-sizing: border-box; padding: 0 12px 0 14px; border: 1px solid ${sl.start.bd}; border-radius: 12px; box-shadow: ${sl.start.sh}; background: #FFFFFF; color: #003350; font-family: inherit; font-size: 14.5px; font-weight: 600; white-space: nowrap; cursor: pointer">${sl.start.label}<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5B6E7C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg></button>
<span style="width: 20px; text-align: center; font-size: 13.5px; font-weight: 600; color: #5B6E7C">to</span>
<button type="button" aria-haspopup="dialog" aria-expanded=${sl.end.expanded} aria-label=${sl.end.aria} onClick=${sl.end.toggle} style="display: inline-flex; align-items: center; justify-content: space-between; gap: 8px; width: 132px; height: 44px; box-sizing: border-box; padding: 0 12px 0 14px; border: 1px solid ${sl.end.bd}; border-radius: 12px; box-shadow: ${sl.end.sh}; background: #FFFFFF; color: #003350; font-family: inherit; font-size: 14.5px; font-weight: 600; white-space: nowrap; cursor: pointer">${sl.end.label}<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5B6E7C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg></button>
<button type="button" aria-label=${sl.delAria} title="Remove timing" onClick=${sl.remove} style="width: 40px; height: 40px; flex: none; display: inline-flex; align-items: center; justify-content: center; padding: 0; border: 0; border-radius: 10px; background: none; cursor: pointer"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#3E5566" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path><line x1="10" x2="10" y1="11" y2="17"></line><line x1="14" x2="14" y1="11" y2="17"></line></svg></button>
${(sl.isLast) ? html`<button type="button" onClick=${sl.addMore} style="display: inline-flex; align-items: center; gap: 6px; height: 36px; padding: 0 10px 0 6px; border: 0; border-radius: 8px; background: none; color: #003350; font-family: inherit; font-size: 13.5px; font-weight: 700; white-space: nowrap; cursor: pointer"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"></path><path d="M12 5v14"></path></svg>More timing</button>` : null}
</div>
${(sl.hasErr) ? html`<span role="alert" style="display: flex; align-items: center; gap: 6px; font-size: 13px; line-height: 18px; font-weight: 600; color: #A81433"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex: none"><circle cx="12" cy="12" r="10"></circle><line x1="12" x2="12" y1="8" y2="12"></line><line x1="12" x2="12.01" y1="16" y2="16"></line></svg>${sl.err}</span>` : null}
</div>
`)}

${(d.pickOpen) ? html`
<div role="dialog" aria-label=${d.pk.title} style="position: absolute; top: ${d.pk.top}; left: ${d.pk.left}; z-index: 20; width: 336px; box-sizing: border-box; display: flex; flex-direction: column; gap: 12px; padding: 14px; background: #FFFFFF; border: 1px solid #E3E9EE; border-radius: 14px; box-shadow: 0 12px 32px rgba(0, 51, 80, 0.16)">
<div style="display: flex; align-items: baseline; justify-content: space-between; gap: 12px">
<span style="font-size: 12.5px; font-weight: 700; color: #3E5566; white-space: nowrap">${d.pk.title}</span>
<span style="font-size: 18px; font-weight: 800; white-space: nowrap">${d.pk.value}</span>
</div>
<div style="display: flex; flex-direction: column; gap: 6px">
<span style="font-size: 12px; font-weight: 700; color: #5B6E7C">Hour</span>
<div role="listbox" aria-label="Hour" style="display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 6px">${(d.pk.hours).map((o) => html`<button type="button" role="option" aria-selected=${o.sel} onClick=${o.pick} style="height: 34px; padding: 0; border: 1px solid ${o.bd}; border-radius: 10px; background: ${o.bg}; color: #003350; font-family: inherit; font-size: 13.5px; font-weight: ${o.fw}; cursor: pointer">${o.label}</button>`)}</div>
</div>
<div style="display: flex; flex-direction: column; gap: 6px">
<span style="font-size: 12px; font-weight: 700; color: #5B6E7C">Minutes</span>
<div role="listbox" aria-label="Minutes" style="display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 6px">${(d.pk.mins).map((o) => html`<button type="button" role="option" aria-selected=${o.sel} onClick=${o.pick} style="height: 34px; padding: 0; border: 1px solid ${o.bd}; border-radius: 10px; background: ${o.bg}; color: #003350; font-family: inherit; font-size: 13.5px; font-weight: ${o.fw}; cursor: pointer">${o.label}</button>`)}</div>
</div>
<div style="display: flex; align-items: center; gap: 6px">
<div role="listbox" aria-label="AM or PM" style="display: inline-flex; gap: 6px">
<button type="button" role="option" aria-selected=${d.pk.am.sel} onClick=${d.pk.am.pick} style="width: 56px; height: 36px; padding: 0; border: 1px solid ${d.pk.am.bd}; border-radius: 10px; background: ${d.pk.am.bg}; color: #003350; font-family: inherit; font-size: 13.5px; font-weight: ${d.pk.am.fw}; cursor: pointer">AM</button>
<button type="button" role="option" aria-selected=${d.pk.pm.sel} onClick=${d.pk.pm.pick} style="width: 56px; height: 36px; padding: 0; border: 1px solid ${d.pk.pm.bd}; border-radius: 10px; background: ${d.pk.pm.bg}; color: #003350; font-family: inherit; font-size: 13.5px; font-weight: ${d.pk.pm.fw}; cursor: pointer">PM</button>
</div>
<button type="button" onClick=${d.pk.done} style="margin-left: auto; height: 36px; padding: 0 18px; border: 0; border-radius: 10px; background: #003350; color: #FFFFFF; font-family: inherit; font-size: 13.5px; font-weight: 700; white-space: nowrap; cursor: pointer">Done</button>
</div>
</div>
` : null}
` : null}
${(d.closed) ? html`<span style="line-height: 44px; font-size: 14px; font-weight: 600; color: #5B6E7C; white-space: nowrap">No timings</span>` : null}
</div>

<div style="display: flex; align-items: center; gap: 8px; width: 184px; height: 44px">
<button type="button" aria-pressed=${d.copyPressed} aria-label=${d.copyAria} onClick=${d.copy} style="display: inline-flex; align-items: center; gap: 6px; height: 36px; padding: 0 12px 0 10px; border: 1px solid ${d.copyBd}; border-radius: 10px; background: ${d.copyBg}; color: #003350; font-family: inherit; font-size: 13.5px; font-weight: 700; white-space: nowrap; cursor: pointer"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"></rect><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"></path></svg>${d.copyLabel}</button>
<button type="button" disabled=${d.pasteDisabled} aria-label=${d.pasteAria} onClick=${d.paste} style="display: inline-flex; align-items: center; gap: 6px; height: 36px; padding: 0 12px 0 10px; border: 1px solid ${d.pasteBd}; border-radius: 10px; background: #FFFFFF; color: ${d.pasteFg}; font-family: inherit; font-size: 13.5px; font-weight: 700; white-space: nowrap; cursor: ${d.pasteCursor}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 2H9a1 1 0 0 0-1 1v2c0 .6.4 1 1 1h6c.6 0 1-.4 1-1V3c0-.6-.4-1-1-1Z"></path><path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2"></path></svg>Paste</button>
</div>
</div>
`)}
</div>
` : null}

${(allDay) ? html`
<div style="display: flex; align-items: center; gap: 12px; padding: 16px 18px; border-radius: 14px; border: 1px dashed #C9D5DD; font-size: 14px; line-height: 20px; color: #3E5566">
<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#003350" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex: none"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
<span>Open all day, every day. Turn off Available 24/7 to set timings for each day.</span>
</div>
` : null}

<section aria-labelledby="bh-pre" style="display: flex; gap: 14px; padding: 16px 18px; border-radius: 14px; background: ${ex.bg}">
<span style="width: 36px; height: 36px; flex: none; border-radius: 50%; background: #FFFFFF; display: flex; align-items: center; justify-content: center"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke=${ex.fg} stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5"></path><path d="M16 2v4"></path><path d="M8 2v4"></path><path d="M3 10h5"></path><path d="M17.5 17.5 16 16.3V14"></path><circle cx="16" cy="16" r="6"></circle></svg></span>
<div style="display: flex; flex-direction: column; gap: 6px; min-width: 0">
<h3 id="bh-pre" style="margin: 0; font-size: 15px; font-weight: 700; color: ${ex.fg}">${ex.title}</h3>
<p style="margin: 0; font-size: 13.5px; line-height: 20px; color: ${ex.bodyFg}">${ex.body}</p>
${(ex.hasExample) ? html`
<p style="margin: 0; font-size: 13.5px; line-height: 20px; color: #003350"><strong style="font-weight: 700">${ex.lead}</strong> ${ex.main}</p>
<p style="margin: 0; font-size: 13px; line-height: 19px; color: #5B6E7C">${ex.why}</p>
` : null}
</div>
</section>

</div>

<footer style="display: flex; flex-wrap: wrap; align-items: center; gap: 12px 16px; padding: 18px 28px; border-top: 1px solid #EDF1F4">
<span style="display: inline-flex; align-items: center; gap: 8px; font-size: 14px; font-weight: 700; color: #3E5566; white-space: nowrap"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>${summary}</span>
${(hasErr) ? html`<span role="alert" style="font-size: 13.5px; font-weight: 700; color: #A81433; white-space: nowrap">${errText}</span>` : null}
<div style="margin-left: auto; display: flex; gap: 12px">
<button type="button" onClick=${close} style="font-family: inherit; cursor: pointer; display: inline-flex; align-items: center; height: 44px; box-sizing: border-box; padding: 0 20px; border: 1px solid #C9D5DD; border-radius: 12px; background: #FFFFFF; color: #003350; font-size: 14.5px; font-weight: 700; text-decoration: none; white-space: nowrap">Cancel</button>
${(noErr) ? html`<button type="button" onClick=${save} style="font-family: inherit; cursor: pointer; border: 0; display: inline-flex; align-items: center; height: 44px; box-sizing: border-box; padding: 0 24px; border-radius: 12px; background: #003350; color: #FFFFFF; font-size: 14.5px; font-weight: 700; text-decoration: none; white-space: nowrap">Save</button>` : null}
${(hasErr) ? html`<button type="button" disabled=${yes} style="height: 44px; padding: 0 24px; border: 0; border-radius: 12px; background: #E3E9EE; color: #5B6E7C; font-family: inherit; font-size: 14.5px; font-weight: 700; white-space: nowrap; cursor: not-allowed">Save</button>` : null}
</div>
</footer>

</div>
</div>`;
};

// ---- src/templates/orders.js
// Generated from design-source/AdminPreorder.dc.html by tools/convert.py, then edited by hand.
T.orders = function (V) {
  const { dur, fld, acc, ao, ap, cardOrder, cardPre, ex, imd, longDur, mode, noOrder, noPre, pickAuto, pickBefore, pickWithin, rAuto, rBefore, rWithin, reg, repeatEsc, sel, toggleImd, toggleLong, toggleOrder, togglePre, toggleRepeat, wrap } = V;
  return html`<div style="box-sizing: border-box; min-height: ${wrap.minH}; padding: ${wrap.pad}; background: ${wrap.bg}; color: #003350; font-family: 'DM Sans', system-ui, -apple-system, 'Segoe UI', sans-serif">
<section id="orders" aria-labelledby="orders-title" style="display: flex; flex-wrap: wrap; background: #FFFFFF; border: 1px solid #E3E9EE; border-radius: 16px">

<div style="flex: 999 1 560px; min-width: 0; box-sizing: border-box; padding: 24px; display: flex; flex-direction: column; gap: 20px">
<h2 id="orders-title" style="margin: 0; font-size: 20px; font-weight: 700; letter-spacing: -0.01em">Orders & delivery</h2>

<div style="display: flex; flex-direction: column; gap: 12px">
<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px">
<label style="display: flex; align-items: center; gap: 12px; min-height: 64px; box-sizing: border-box; padding: 12px 16px; border-radius: 14px; border: 1px solid ${cardOrder.bd}; background: ${cardOrder.bg}; box-shadow: ${cardOrder.sh}; cursor: pointer"><input type="checkbox" checked=${ao} onChange=${toggleOrder} style="width: 20px; height: 20px; margin: 0; flex: none; accent-color: #003350" /><span style="display: flex; flex-direction: column; gap: 2px; min-width: 0"><span style="font-size: 15px; font-weight: 700; white-space: nowrap">Allow Order</span><span style="font-size: 13px; color: #3E5566; white-space: nowrap">Regular ordering</span></span></label>
<label style="display: flex; align-items: center; gap: 12px; min-height: 64px; box-sizing: border-box; padding: 12px 16px; border-radius: 14px; border: 1px solid ${cardPre.bd}; background: ${cardPre.bg}; box-shadow: ${cardPre.sh}; cursor: pointer"><input type="checkbox" checked=${ap} onChange=${togglePre} style="width: 20px; height: 20px; margin: 0; flex: none; accent-color: #003350" /><span style="display: flex; flex-direction: column; gap: 2px; min-width: 0"><span style="display: flex; align-items: center; gap: 8px; font-size: 15px; font-weight: 700; white-space: nowrap">Allow Pre-order<span style="height: 20px; padding: 0 7px; border-radius: 999px; background: #29B8E5; color: #003350; font-size: 10.5px; font-weight: 800; display: inline-flex; align-items: center">NEW</span></span><span style="font-size: 13px; color: #3E5566; white-space: nowrap">Pre-ordering</span></span></label>
</div>
<p role="status" style="margin: 0; display: flex; align-items: center; gap: 8px; min-height: 36px; box-sizing: border-box; padding: 6px 12px; border-radius: 10px; background: ${mode.bg}; color: ${mode.fg}; font-size: 13.5px; font-weight: 600">${(mode.warn) ? html`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex: none"><circle cx="12" cy="12" r="10"></circle><line x1="12" x2="12" y1="8" y2="12"></line><line x1="12" x2="12.01" y1="16" y2="16"></line></svg>` : null}${(mode.info) ? html`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex: none"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg>` : null}${mode.text}</p>
</div>

<div style="height: 1px; background: #EDF1F4"></div>

<div style="display: flex; flex-direction: column; gap: 14px">
<h3 style="margin: 0; font-size: 13px; font-weight: 800; letter-spacing: 0.04em; text-transform: uppercase; color: #3E5566">Regular orders</h3>
<div role="group" aria-label="Delivery duration" style="display: flex; flex-direction: column; gap: 6px">
<span style="font-size: 13px; font-weight: 700; color: ${reg.label}; white-space: nowrap">Delivery duration <span style="color: ${reg.req}">*</span></span>
<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px">
<label style="display: inline-flex; align-items: center; gap: 6px; height: 44px; box-sizing: border-box; padding: 0 14px; border: 1px solid ${dur.bd}; border-radius: 12px; background: ${reg.fieldBg}; color: ${reg.fg}; font-family: inherit; font-size: 14.5px; font-weight: 700; white-space: nowrap; cursor: text"><input type="number" inputmode="numeric" min="0" max="99" aria-label="Delivery duration hours" value=${dur.h} onInput=${dur.onH} disabled=${noOrder} style="width: 3.2ch; padding: 0; border: 0; background: transparent; font: inherit; color: inherit; outline: none; text-align: right" /><span style="font-weight: 500; color: #5B6E7C">h</span></label>
<label style="display: inline-flex; align-items: center; gap: 6px; height: 44px; box-sizing: border-box; padding: 0 14px; border: 1px solid ${dur.bd}; border-radius: 12px; background: ${reg.fieldBg}; color: ${reg.fg}; font-family: inherit; font-size: 14.5px; font-weight: 700; white-space: nowrap; cursor: text"><input type="number" inputmode="numeric" min="0" max="59" aria-label="Delivery duration minutes" value=${dur.m} onInput=${dur.onM} disabled=${noOrder} style="width: 3.2ch; padding: 0; border: 0; background: transparent; font: inherit; color: inherit; outline: none; text-align: right" /><span style="font-weight: 500; color: #5B6E7C">min</span></label>
</div>
<span style="font-size: 13px; color: ${dur.helpFg}; font-weight: ${dur.helpFw}">${dur.help}</span>
</div>
<div style="display: flex; align-items: flex-start; gap: 4px">
<label style="display: flex; align-items: flex-start; gap: 12px; cursor: pointer"><input type="checkbox" checked=${longDur} disabled=${noOrder} onChange=${toggleLong} style="width: 18px; height: 18px; margin: 1px 0 0; flex: none; accent-color: #003350" /><span style="display: flex; flex-direction: column; gap: 2px"><span style="font-size: 14.5px; font-weight: 600; color: ${reg.fg}; white-space: nowrap">Long Duration Orders</span>${(noOrder) ? html`<span style="font-size: 13px; color: #5B6E7C">Disabled because Allow Order is off.</span>` : null}</span></label>
<button type="button" aria-label="About Long Duration Orders" style="width: 24px; height: 22px; flex: none; border: 0; background: none; padding: 0; color: #5B6E7C; display: inline-flex; align-items: center; justify-content: center; cursor: pointer"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg></button>
</div>
<div style="display: flex; align-items: flex-start; gap: 4px">
<label style="display: flex; align-items: flex-start; gap: 12px; cursor: pointer"><input type="checkbox" checked=${repeatEsc} disabled=${noOrder} onChange=${toggleRepeat} style="width: 18px; height: 18px; margin: 1px 0 0; flex: none; accent-color: #003350" /><span style="display: flex; flex-direction: column; gap: 2px"><span style="font-size: 14.5px; font-weight: 600; color: ${reg.fg}; white-space: nowrap">Enable Repeat Escalations</span>${(noOrder) ? html`<span style="font-size: 13px; color: #5B6E7C">Disabled because Allow Order is off.</span>` : null}</span></label>
<button type="button" aria-label="About Enable Repeat Escalations" style="width: 24px; height: 22px; flex: none; border: 0; background: none; padding: 0; color: #5B6E7C; display: inline-flex; align-items: center; justify-content: center; cursor: pointer"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg></button>
</div>
</div>

<div style="height: 1px; background: #EDF1F4"></div>

${(noPre) ? html`
<div style="display: flex; flex-direction: column; gap: 8px">
<h3 style="margin: 0; font-size: 13px; font-weight: 800; letter-spacing: 0.04em; text-transform: uppercase; color: #3E5566">Pre-orders</h3>
<p style="margin: 0; font-size: 14px; color: #5B6E7C">Tick Allow Pre-order to choose how pre-orders are accepted.</p>
</div>
` : null}

${(ap) ? html`
<fieldset style="margin: 0; padding: 0; border: 0; min-width: 0; display: flex; flex-direction: column; gap: 10px">
<legend style="padding: 0; margin: 0 0 4px; display: flex; flex-direction: column; gap: 4px"><span style="font-size: 13px; font-weight: 800; letter-spacing: 0.04em; text-transform: uppercase; color: #3E5566">Pre-orders</span><span style="font-size: 17px; font-weight: 700; color: #003350">Order Acceptance</span></legend>

<div style="display: flex; flex-direction: column; gap: 6px; padding: 14px 16px; border-radius: 14px; border: 1px solid ${rAuto.bd}; background: ${rAuto.bg}; box-shadow: ${rAuto.sh}">
<label style="display: flex; align-items: center; gap: 12px; min-height: 28px; font-size: 15px; font-weight: 700; white-space: nowrap; cursor: pointer"><input type="radio" name="order-acceptance" checked=${acc.auto} onChange=${pickAuto} style="width: 18px; height: 18px; margin: 0; flex: none; accent-color: #003350" />Auto Accept Orders</label>
<p style="margin: 0 0 0 30px; font-size: 13.5px; line-height: 19.5px; color: #3E5566">Orders are accepted automatically within 5 minutes of placement. Only for businesses that process orders promptly.</p>
</div>

<div style="display: flex; flex-direction: column; gap: 6px; padding: 14px 16px; border-radius: 14px; border: 1px solid ${rWithin.bd}; background: ${rWithin.bg}; box-shadow: ${rWithin.sh}">
<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px 10px">
<label style="display: inline-flex; align-items: center; gap: 12px; min-height: 36px; font-size: 15px; font-weight: 700; white-space: nowrap; cursor: pointer"><input type="radio" name="order-acceptance" checked=${acc.within} onChange=${pickWithin} style="width: 18px; height: 18px; margin: 0; flex: none; accent-color: #003350" />Accept Orders Within</label>
<span style="position: relative; display: inline-flex">
<button type="button" aria-haspopup="listbox" aria-expanded=${sel.wh.expanded} aria-label="Hours" onClick=${sel.wh.toggle} style="display: inline-flex; align-items: center; gap: 4px; height: 36px; padding: 0 8px 0 12px; border: 1px solid ${sel.wh.bd}; border-radius: 10px; background: #FFFFFF; color: ${sel.wh.fg}; font-family: inherit; font-size: 14px; font-weight: 700; white-space: nowrap; cursor: pointer">${sel.wh.label}<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5B6E7C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg></button>
${(sel.wh.isOpen) ? html`<div style="position: absolute; top: 42px; left: 0; z-index: 10; width: 300px; box-sizing: border-box; display: flex; flex-direction: column; gap: 8px; padding: 12px; background: #FFFFFF; border: 1px solid #E3E9EE; border-radius: 14px; box-shadow: 0 12px 32px rgba(0, 51, 80, 0.16)"><span style="font-size: 12.5px; font-weight: 700; color: #3E5566">Hours</span><div role="listbox" aria-label="Hours" style="display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 6px">${(sel.wh.opts).map((o) => html`<button type="button" role="option" aria-selected=${o.sel} onClick=${o.pick} style="height: 36px; border: 1px solid ${o.bd}; border-radius: 10px; background: ${o.bg}; color: #003350; font-family: inherit; font-size: 13.5px; font-weight: ${o.fw}; white-space: nowrap; cursor: pointer">${o.label}</button>`)}</div></div>` : null}
</span>
<span style="position: relative; display: inline-flex">
<button type="button" aria-haspopup="listbox" aria-expanded=${sel.wm.expanded} aria-label="Minutes" onClick=${sel.wm.toggle} style="display: inline-flex; align-items: center; gap: 4px; height: 36px; padding: 0 8px 0 12px; border: 1px solid ${sel.wm.bd}; border-radius: 10px; background: #FFFFFF; color: ${sel.wm.fg}; font-family: inherit; font-size: 14px; font-weight: 700; white-space: nowrap; cursor: pointer">${sel.wm.label}<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5B6E7C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg></button>
${(sel.wm.isOpen) ? html`<div style="position: absolute; top: 42px; left: 0; z-index: 10; width: 300px; box-sizing: border-box; display: flex; flex-direction: column; gap: 8px; padding: 12px; background: #FFFFFF; border: 1px solid #E3E9EE; border-radius: 14px; box-shadow: 0 12px 32px rgba(0, 51, 80, 0.16)"><span style="font-size: 12.5px; font-weight: 700; color: #3E5566">Minutes</span><div role="listbox" aria-label="Minutes" style="display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 6px">${(sel.wm.opts).map((o) => html`<button type="button" role="option" aria-selected=${o.sel} onClick=${o.pick} style="height: 36px; border: 1px solid ${o.bd}; border-radius: 10px; background: ${o.bg}; color: #003350; font-family: inherit; font-size: 13.5px; font-weight: ${o.fw}; white-space: nowrap; cursor: pointer">${o.label}</button>`)}</div></div>` : null}
</span>
<span style="font-size: 15px; font-weight: 700; white-space: nowrap">of Placement</span>
</div>
<p style="margin: 0 0 0 30px; font-size: 13.5px; line-height: 19.5px; color: #3E5566">Only business hours are counted, from <a href="#hours" style="color: #003350; font-weight: 700; text-underline-offset: 3px">Set Business Hours</a> under Location.</p>
</div>

<div style="display: flex; flex-direction: column; gap: 6px; padding: 14px 16px; border-radius: 14px; border: 1px solid ${rBefore.bd}; background: ${rBefore.bg}; box-shadow: ${rBefore.sh}">
<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px 10px">
<label style="display: inline-flex; align-items: center; gap: 12px; min-height: 36px; font-size: 15px; font-weight: 700; white-space: nowrap; cursor: pointer"><input type="radio" name="order-acceptance" checked=${acc.before} onChange=${pickBefore} style="width: 18px; height: 18px; margin: 0; flex: none; accent-color: #003350" />Accept Orders</label>
<span style="position: relative; display: inline-flex">
<button type="button" aria-haspopup="listbox" aria-expanded=${sel.bh.expanded} aria-label="Hours" onClick=${sel.bh.toggle} style="display: inline-flex; align-items: center; gap: 4px; height: 36px; padding: 0 8px 0 12px; border: 1px solid ${sel.bh.bd}; border-radius: 10px; background: #FFFFFF; color: ${sel.bh.fg}; font-family: inherit; font-size: 14px; font-weight: 700; white-space: nowrap; cursor: pointer">${sel.bh.label}<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5B6E7C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg></button>
${(sel.bh.isOpen) ? html`<div style="position: absolute; top: 42px; left: 0; z-index: 10; width: 300px; box-sizing: border-box; display: flex; flex-direction: column; gap: 8px; padding: 12px; background: #FFFFFF; border: 1px solid #E3E9EE; border-radius: 14px; box-shadow: 0 12px 32px rgba(0, 51, 80, 0.16)"><span style="font-size: 12.5px; font-weight: 700; color: #3E5566">Hours</span><div role="listbox" aria-label="Hours" style="display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 6px">${(sel.bh.opts).map((o) => html`<button type="button" role="option" aria-selected=${o.sel} onClick=${o.pick} style="height: 36px; border: 1px solid ${o.bd}; border-radius: 10px; background: ${o.bg}; color: #003350; font-family: inherit; font-size: 13.5px; font-weight: ${o.fw}; white-space: nowrap; cursor: pointer">${o.label}</button>`)}</div></div>` : null}
</span>
<span style="position: relative; display: inline-flex">
<button type="button" aria-haspopup="listbox" aria-expanded=${sel.bm.expanded} aria-label="Minutes" onClick=${sel.bm.toggle} style="display: inline-flex; align-items: center; gap: 4px; height: 36px; padding: 0 8px 0 12px; border: 1px solid ${sel.bm.bd}; border-radius: 10px; background: #FFFFFF; color: ${sel.bm.fg}; font-family: inherit; font-size: 14px; font-weight: 700; white-space: nowrap; cursor: pointer">${sel.bm.label}<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5B6E7C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg></button>
${(sel.bm.isOpen) ? html`<div style="position: absolute; top: 42px; left: 0; z-index: 10; width: 300px; box-sizing: border-box; display: flex; flex-direction: column; gap: 8px; padding: 12px; background: #FFFFFF; border: 1px solid #E3E9EE; border-radius: 14px; box-shadow: 0 12px 32px rgba(0, 51, 80, 0.16)"><span style="font-size: 12.5px; font-weight: 700; color: #3E5566">Minutes</span><div role="listbox" aria-label="Minutes" style="display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 6px">${(sel.bm.opts).map((o) => html`<button type="button" role="option" aria-selected=${o.sel} onClick=${o.pick} style="height: 36px; border: 1px solid ${o.bd}; border-radius: 10px; background: ${o.bg}; color: #003350; font-family: inherit; font-size: 13.5px; font-weight: ${o.fw}; white-space: nowrap; cursor: pointer">${o.label}</button>`)}</div></div>` : null}
</span>
<span style="font-size: 15px; font-weight: 700; white-space: nowrap">before Delivery Start Time</span>
</div>
<p style="margin: 0 0 0 30px; font-size: 13.5px; line-height: 19.5px; color: #3E5566">Counted back from each pre-order's delivery start.</p>
</div>
</fieldset>
` : null}

<div style="height: 1px; background: #EDF1F4"></div>

<div style="display: flex; flex-direction: column; gap: 14px">
<h3 style="margin: 0; font-size: 13px; font-weight: 800; letter-spacing: 0.04em; text-transform: uppercase; color: #3E5566">Other order settings</h3>
<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px">
<label style="display: flex; flex-direction: column; gap: 6px; min-width: 0"><span style="font-size: 13px; font-weight: 700; color: #3E5566; white-space: nowrap">Order position <span style="color: #A81433">*</span></span><input id="f-orderPosition" value=${fld.orderPosition.value} onInput=${fld.orderPosition.onInput} style="height: 44px; box-sizing: border-box; padding: 0 14px; border: 1px solid ${fld.orderPosition.bd}; border-radius: 12px; background: #FFFFFF; font-family: inherit; font-size: 14.5px; color: #003350; outline: none; min-width: 0" />${fld.orderPosition.err}</label>
<label style="display: flex; flex-direction: column; gap: 6px; min-width: 0"><span style="font-size: 13px; font-weight: 700; color: #3E5566; white-space: nowrap">Minimum order amount</span><input placeholder="Minimum order amount" inputmode="decimal" value=${fld.minOrder.value} onInput=${fld.minOrder.onInput} style="height: 44px; box-sizing: border-box; padding: 0 14px; border: 1px solid #C9D5DD; border-radius: 12px; background: #FFFFFF; font-family: inherit; font-size: 14.5px; color: #003350; outline: none; min-width: 0" /></label>
<label style="display: flex; flex-direction: column; gap: 6px; min-width: 0"><span style="font-size: 13px; font-weight: 700; color: #3E5566; white-space: nowrap">Delivery fee</span><input placeholder="Delivery fee" inputmode="decimal" value=${fld.deliveryFee.value} onInput=${fld.deliveryFee.onInput} style="height: 44px; box-sizing: border-box; padding: 0 14px; border: 1px solid #C9D5DD; border-radius: 12px; background: #FFFFFF; font-family: inherit; font-size: 14.5px; color: #003350; outline: none; min-width: 0" /></label>
</div>
<div style="display: flex; align-items: flex-start; gap: 4px">
<label style="display: flex; align-items: flex-start; gap: 12px; cursor: pointer"><input type="checkbox" checked=${imd} onChange=${toggleImd} style="width: 18px; height: 18px; margin: 1px 0 0; flex: none; accent-color: #003350" /><span style="font-size: 14.5px; font-weight: 600; white-space: nowrap">Internally Managed Deliveries</span></label>
<button type="button" aria-label="About Internally Managed Deliveries" style="width: 24px; height: 22px; flex: none; border: 0; background: none; padding: 0; color: #5B6E7C; display: inline-flex; align-items: center; justify-content: center; cursor: pointer"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg></button>
</div>
</div>
</div>

<aside aria-labelledby="esc-title" style="flex: 1 1 300px; min-width: 0; box-sizing: border-box; display: flex; flex-direction: column; gap: 18px; padding: 24px; border-left: 1px solid #EDF1F4">
<div style="display: flex; flex-direction: column; gap: 4px">
<h3 id="esc-title" style="margin: 0; font-size: 17px; font-weight: 700">Pre-order escalations</h3>
<p style="margin: 0; font-size: 13.5px; color: #3E5566">What happens when pre-orders run late.</p>
</div>

${(noPre) ? html`
<p style="margin: 0; padding: 14px 16px; border-radius: 12px; background: #F2F5F8; font-size: 13.5px; line-height: 19.5px; color: #3E5566">These apply to pre-orders only. Tick Allow Pre-order to see them.</p>
` : null}

${(ap) ? html`
<div style="display: flex; flex-direction: column; gap: 12px">
<h4 style="margin: 0; display: flex; align-items: center; gap: 8px; font-size: 15px; font-weight: 700"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#003350" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>Not accepted in time</h4>
${(acc.auto) ? html`
<p style="margin: 0; padding: 12px 14px; border-radius: 12px; background: #F2F5F8; font-size: 13.5px; line-height: 19.5px; color: #3E5566">Orders are accepted automatically within 5 minutes, so there's no acceptance escalation.</p>
` : null}
${(acc.notAuto) ? html`
<p style="margin: 0; padding: 12px 14px; border-radius: 12px; background: #EEF3F7; font-size: 13.5px; line-height: 19.5px; color: #003350">${ex.text}</p>
<ul style="margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 10px">
<li style="display: flex; align-items: center; gap: 12px; font-size: 13.5px; line-height: 19.5px"><span style="width: 32px; height: 32px; flex: none; border-radius: 50%; background: #EEF3F7; display: flex; align-items: center; justify-content: center"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#003350" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m2 8 2 2-2 2 2 2-2 2"></path><path d="m22 8-2 2 2 2-2 2 2 2"></path><rect width="8" height="14" x="8" y="5" rx="1"></rect></svg></span><span>Long vibration to the vendor <b>every 5 minutes</b> until accepted</span></li>
<li style="display: flex; align-items: center; gap: 12px; font-size: 13.5px; line-height: 19.5px"><span style="width: 32px; height: 32px; flex: none; border-radius: 50%; background: #EEF3F7; display: flex; align-items: center; justify-content: center"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#003350" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg></span><span>Exotel call to the vendor <b>at delivery start</b></span></li>
<li style="display: flex; align-items: center; gap: 12px; font-size: 13.5px; line-height: 19.5px"><span style="width: 32px; height: 32px; flex: none; border-radius: 50%; background: #EEF3F7; display: flex; align-items: center; justify-content: center"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#003350" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"></path><path d="M13 5v2"></path><path d="M13 17v2"></path><path d="M13 11v2"></path></svg></span><span>Freshdesk notification to admin <b>at delivery start</b></span></li>
</ul>
` : null}
</div>

<div style="height: 1px; background: #EDF1F4"></div>

<div style="display: flex; flex-direction: column; gap: 12px">
<h4 style="margin: 0; display: flex; align-items: center; gap: 8px; font-size: 15px; font-weight: 700"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#003350" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"></path><path d="M15 18H9"></path><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"></path><circle cx="17" cy="18" r="2"></circle><circle cx="7" cy="18" r="2"></circle></svg>Not delivered by delivery end</h4>
<p style="margin: 0; font-size: 13px; color: #5B6E7C">Applies with any Order Acceptance option.</p>
<ul style="margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 10px">
<li style="display: flex; align-items: center; gap: 12px; font-size: 13.5px; line-height: 19.5px"><span style="width: 32px; height: 32px; flex: none; border-radius: 50%; background: #EEF3F7; display: flex; align-items: center; justify-content: center"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#003350" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m2 8 2 2-2 2 2 2-2 2"></path><path d="m22 8-2 2 2 2-2 2 2 2"></path><rect width="8" height="14" x="8" y="5" rx="1"></rect></svg></span><span>Long vibration to the vendor <b>every 5 minutes</b> after delivery end</span></li>
<li style="display: flex; align-items: center; gap: 12px; font-size: 13.5px; line-height: 19.5px"><span style="width: 32px; height: 32px; flex: none; border-radius: 50%; background: #EEF3F7; display: flex; align-items: center; justify-content: center"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#003350" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg></span><span>Exotel call to the vendor <b>at delivery end</b></span></li>
<li style="display: flex; align-items: center; gap: 12px; font-size: 13.5px; line-height: 19.5px"><span style="width: 32px; height: 32px; flex: none; border-radius: 50%; background: #EEF3F7; display: flex; align-items: center; justify-content: center"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#003350" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"></path><path d="M13 5v2"></path><path d="M13 17v2"></path><path d="M13 11v2"></path></svg></span><span>Freshdesk notification to admin <b>at delivery end</b></span></li>
</ul>
<p style="margin: 0; padding: 12px 14px; border-radius: 12px; background: #F2F5F8; font-size: 13.5px; line-height: 19.5px; color: #3E5566">All late orders in the same slot share one alert, one call and one notification, even if there are 50 of them.</p>
</div>
` : null}
</aside>

</section>
</div>`;
};

// ---- src/templates/parts.js
// Small pieces shared by the View screen, matching SP-View.dc.html.
const ICON_CHECK = (size, color) => html`<svg width=${size} height=${size} viewBox="0 0 24 24" fill="none" stroke=${color} stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>`;
const ICON_MINUS = (size, color) => html`<svg width=${size} height=${size} viewBox="0 0 24 24" fill="none" stroke=${color} stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"></path></svg>`;

// A definition value; empty values read "Not added" (or the given text) in grey.
T.dd = function (v, empty) {
  const text = v === undefined || v === null ? '' : String(v);
  return text.trim()
    ? html`<dd style="margin: 0; font-size: 14.5px; font-weight: 600; overflow-wrap: anywhere; white-space: pre-line">${text}</dd>`
    : html`<dd style="margin: 0; font-size: 14.5px; font-weight: 500; color: #5B6E7C">${empty || 'Not added'}</dd>`;
};

// An On/Off row.
T.flag = function (label, on) {
  return on
    ? html`<li style="display: flex; align-items: center; gap: 10px; min-height: 32px; font-size: 14px; font-weight: 600"><span style="width: 24px; height: 24px; flex: none; border-radius: 50%; background: #DCE6EE; display: flex; align-items: center; justify-content: center">${ICON_CHECK(14, '#003350')}</span>${label}<span style="margin-left: auto; font-size: 13px; font-weight: 700">On</span></li>`
    : html`<li style="display: flex; align-items: center; gap: 10px; min-height: 32px; font-size: 14px; font-weight: 600; color: #3E5566"><span style="width: 24px; height: 24px; flex: none; border-radius: 50%; background: #F2F5F8; display: flex; align-items: center; justify-content: center">${ICON_MINUS(14, '#5B6E7C')}</span>${label}<span style="margin-left: auto; font-size: 13px; font-weight: 700; color: #5B6E7C">Off</span></li>`;
};

// An Allow Order / Allow Pre-order tile.
T.tile = function (label, sub, on) {
  return on
    ? html`<div style="display: flex; align-items: center; gap: 12px; min-height: 60px; box-sizing: border-box; padding: 10px 16px; border-radius: 14px; background: #EEF3F7; box-shadow: 0 0 0 1px #B3C2CB"><span style="width: 28px; height: 28px; flex: none; border-radius: 50%; background: #003350; display: flex; align-items: center; justify-content: center">${ICON_CHECK(15, '#FFFFFF')}</span><span style="display: flex; flex-direction: column; gap: 2px; min-width: 0"><span style="font-size: 15px; font-weight: 700; white-space: nowrap">${label}</span><span style="font-size: 13px; color: #3E5566; white-space: nowrap">${sub} · On</span></span></div>`
    : html`<div style="display: flex; align-items: center; gap: 12px; min-height: 60px; box-sizing: border-box; padding: 10px 16px; border-radius: 14px; background: #FFFFFF; box-shadow: 0 0 0 1px #E3E9EE"><span style="width: 28px; height: 28px; flex: none; border-radius: 50%; background: #F2F5F8; display: flex; align-items: center; justify-content: center">${ICON_MINUS(15, '#5B6E7C')}</span><span style="display: flex; flex-direction: column; gap: 2px; min-width: 0"><span style="font-size: 15px; font-weight: 700; color: #3E5566; white-space: nowrap">${label}</span><span style="font-size: 13px; color: #5B6E7C; white-space: nowrap">${sub} · Off</span></span></div>`;
};

// A summary chip with a tick (Regular orders, Pre-orders).
T.tickChip = function (label) {
  return html`<span style="display: inline-flex; align-items: center; gap: 6px; height: 28px; padding: 0 10px; border-radius: 8px; background: #DCE6EE; font-size: 13px; font-weight: 700; white-space: nowrap">${ICON_CHECK(13, '#003350')}${label}</span>`;
};

// Required-field message under an input.
T.fieldError = function (msg) {
  return msg
    ? html`<span role="alert" style="display: flex; align-items: center; gap: 6px; font-size: 13px; line-height: 18px; font-weight: 600; color: #A81433"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex: none"><circle cx="12" cy="12" r="10"></circle><line x1="12" x2="12" y1="8" y2="12"></line><line x1="12" x2="12.01" y1="16" y2="16"></line></svg>${msg}</span>`
    : null;
};

// ---- src/templates/subcats.js
// Generated from design-source/Subcategories.dc.html by tools/convert.py, then edited by hand.
T.subcats = function (V) {
  const { pre, reg, wrap } = V;
  return html`<div style="box-sizing: border-box; min-height: ${wrap.minH}; padding: ${wrap.pad}; background: ${wrap.bg}; color: #003350; font-family: 'DM Sans', system-ui, -apple-system, 'Segoe UI', sans-serif">
<section id="subcategories" aria-labelledby="e-subcats" style="display: flex; flex-direction: column; gap: 18px; padding: 24px; background: #FFFFFF; border: 1px solid #E3E9EE; border-radius: 16px">

<div style="display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 4px 16px">
<h2 id="e-subcats" style="margin: 0; font-size: 20px; font-weight: 700; letter-spacing: -0.01em; white-space: nowrap">Sub-categories</h2>
<span style="font-size: 13.5px; line-height: 19px; color: #5B6E7C">Regular orders and pre-orders each have their own list. The vendor adds items under the matching list.</span>
</div>

<div role="group" aria-labelledby="sc-reg-title" style="border: 1px solid #E3E9EE; border-radius: 14px; background: #FFFFFF">
<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 10px 12px; padding: 14px 16px; border-bottom: 1px solid #EDF1F4; border-radius: 14px 14px 0 0; background: ${reg.headBg}">
<span style="width: 36px; height: 36px; flex: none; border-radius: 50%; background: ${reg.iconBg}; display: flex; align-items: center; justify-content: center"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke=${reg.iconFg} stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><path d="M3 6h18"></path><path d="M16 10a4 4 0 0 1-8 0"></path></svg></span>
<div style="display: flex; flex-direction: column; gap: 2px; min-width: 0">
<span id="sc-reg-title" style="display: inline-flex; align-items: center; gap: 8px; font-size: 16px; font-weight: 700; color: ${reg.titleFg}; white-space: nowrap">Regular orders<span style="height: 24px; padding: 0 9px; border-radius: 999px; background: #F2F5F8; font-size: 13px; font-weight: 700; color: #3E5566; display: inline-flex; align-items: center">${reg.count}</span></span>
<span style="font-size: 13px; color: #5B6E7C; white-space: nowrap">Used when Allow Order is on.</span>
</div>
${(reg.on) ? html`<span style="margin-left: auto; display: inline-flex; align-items: center; gap: 6px; height: 28px; padding: 0 10px; border-radius: 8px; background: #DCE6EE; font-size: 13px; font-weight: 700; white-space: nowrap"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#003350" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>Allow Order on</span>` : null}
${(reg.off) ? html`<span style="margin-left: auto; display: inline-flex; align-items: center; gap: 6px; height: 28px; padding: 0 10px; border-radius: 8px; background: #F2F5F8; color: #5B6E7C; font-size: 13px; font-weight: 700; white-space: nowrap"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#5B6E7C" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"></path></svg>Allow Order off</span>` : null}
</div>
<div style="display: flex; flex-direction: column; gap: 12px; padding: 16px">
${(reg.on) ? html`
<div style="display: flex; flex-direction: column; gap: 6px">
<div style="display: flex; gap: 8px">
<input aria-label="Add a regular-order sub-category" placeholder="Add a regular-order sub-category and press Enter" value=${reg.value} onInput=${reg.onInput} onKeyDown=${reg.onKey} style="flex: 1; height: 44px; box-sizing: border-box; padding: 0 14px; border: 1px solid ${reg.inputBd}; border-radius: 12px; background: #FFFFFF; font-family: inherit; font-size: 14.5px; color: #003350; outline: none; min-width: 0" />
<button type="button" onClick=${reg.add} style="display: inline-flex; align-items: center; gap: 6px; height: 44px; padding: 0 16px 0 12px; border: 1px solid #C9D5DD; border-radius: 12px; background: #FFFFFF; color: #003350; font-family: inherit; font-size: 14.5px; font-weight: 700; white-space: nowrap; cursor: pointer"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"></path><path d="M12 5v14"></path></svg>Add</button>
</div>
${(reg.hasErr) ? html`<span role="alert" style="display: flex; align-items: center; gap: 6px; font-size: 13px; line-height: 18px; font-weight: 600; color: #A81433"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex: none"><circle cx="12" cy="12" r="10"></circle><line x1="12" x2="12" y1="8" y2="12"></line><line x1="12" x2="12.01" y1="16" y2="16"></line></svg>${reg.err}</span>` : null}
</div>
` : null}
${(reg.off) ? html`<p style="margin: 0; display: flex; align-items: center; gap: 8px; padding: 10px 12px; border-radius: 10px; background: #F2F5F8; font-size: 13.5px; line-height: 19px; font-weight: 600; color: #3E5566"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#003350" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex: none"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg>Allow Order is off, so these aren’t used. Turn it on under Orders & delivery to edit them.</p>` : null}
${(reg.showEdit) ? html`
<ul aria-label="Regular-order sub-categories" style="margin: 0; padding: 0; list-style: none; display: flex; flex-wrap: wrap; gap: 8px">
${(reg.items).map((c) => html`<li style="display: inline-flex; align-items: center; height: 34px; box-sizing: border-box; padding: 0 2px 0 12px; border-radius: 999px; background: #F2F5F8; border: 1px solid #E3E9EE; font-size: 13.5px; font-weight: 600; white-space: nowrap">${c.name}<button type="button" aria-label=${c.edit} onClick=${c.onEdit} style="width: 28px; height: 28px; margin-left: 4px; border: 0; border-radius: 50%; background: none; color: #3E5566; display: inline-flex; align-items: center; justify-content: center; padding: 0; cursor: pointer"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"></path></svg></button><button type="button" aria-label=${c.remove} onClick=${c.onRemove} style="width: 28px; height: 28px; border: 0; border-radius: 50%; background: none; color: #3E5566; display: inline-flex; align-items: center; justify-content: center; padding: 0; cursor: pointer"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></button></li>`)}
</ul>
` : null}
${(reg.showReadOnly) ? html`
<ul aria-label="Regular-order sub-categories, not in use" style="margin: 0; padding: 0; list-style: none; display: flex; flex-wrap: wrap; gap: 8px">
${(reg.items).map((c) => html`<li style="display: inline-flex; align-items: center; height: 32px; box-sizing: border-box; padding: 0 12px; border-radius: 999px; background: #F2F5F8; border: 1px solid #EDF1F4; font-size: 13.5px; font-weight: 600; color: #5B6E7C; white-space: nowrap">${c.name}</li>`)}
</ul>
` : null}
${(reg.showEmpty) ? html`<div style="display: flex; align-items: center; gap: 12px; padding: 16px; border: 1px dashed #C9D5DD; border-radius: 12px"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#003350" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex: none"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><path d="M3 6h18"></path><path d="M16 10a4 4 0 0 1-8 0"></path></svg><div style="display: flex; flex-direction: column; gap: 2px"><span style="font-size: 14.5px; font-weight: 700">No regular-order sub-categories yet</span><span style="font-size: 13.5px; line-height: 19px; color: #3E5566">Add one above. The vendor adds items for regular orders under these.</span></div></div>` : null}
</div>
</div>

<div role="group" aria-labelledby="sc-pre-title" style="border: 1px solid #E3E9EE; border-radius: 14px; background: #FFFFFF">
<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 10px 12px; padding: 14px 16px; border-bottom: 1px solid #EDF1F4; border-radius: 14px 14px 0 0; background: ${pre.headBg}">
<span style="width: 36px; height: 36px; flex: none; border-radius: 50%; background: ${pre.iconBg}; display: flex; align-items: center; justify-content: center"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke=${pre.iconFg} stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5"></path><path d="M16 2v4"></path><path d="M8 2v4"></path><path d="M3 10h5"></path><path d="M17.5 17.5 16 16.3V14"></path><circle cx="16" cy="16" r="6"></circle></svg></span>
<div style="display: flex; flex-direction: column; gap: 2px; min-width: 0">
<span id="sc-pre-title" style="display: inline-flex; align-items: center; gap: 8px; font-size: 16px; font-weight: 700; color: ${pre.titleFg}; white-space: nowrap">Pre-orders<span style="height: 24px; padding: 0 9px; border-radius: 999px; background: #F2F5F8; font-size: 13px; font-weight: 700; color: #3E5566; display: inline-flex; align-items: center">${pre.count}</span><span style="height: 20px; padding: 0 7px; border-radius: 999px; background: #29B8E5; color: #003350; font-size: 10.5px; font-weight: 800; display: inline-flex; align-items: center">NEW</span></span>
<span style="font-size: 13px; color: #5B6E7C; white-space: nowrap">Used when Allow Pre-order is on.</span>
</div>
${(pre.on) ? html`<span style="margin-left: auto; display: inline-flex; align-items: center; gap: 6px; height: 28px; padding: 0 10px; border-radius: 8px; background: #DCE6EE; font-size: 13px; font-weight: 700; white-space: nowrap"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#003350" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>Allow Pre-order on</span>` : null}
${(pre.off) ? html`<span style="margin-left: auto; display: inline-flex; align-items: center; gap: 6px; height: 28px; padding: 0 10px; border-radius: 8px; background: #F2F5F8; color: #5B6E7C; font-size: 13px; font-weight: 700; white-space: nowrap"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#5B6E7C" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"></path></svg>Allow Pre-order off</span>` : null}
</div>
<div style="display: flex; flex-direction: column; gap: 12px; padding: 16px">
${(pre.on) ? html`
<div style="display: flex; flex-direction: column; gap: 6px">
<div style="display: flex; gap: 8px">
<input aria-label="Add a pre-order sub-category" placeholder="Add a pre-order sub-category and press Enter" value=${pre.value} onInput=${pre.onInput} onKeyDown=${pre.onKey} style="flex: 1; height: 44px; box-sizing: border-box; padding: 0 14px; border: 1px solid ${pre.inputBd}; border-radius: 12px; background: #FFFFFF; font-family: inherit; font-size: 14.5px; color: #003350; outline: none; min-width: 0" />
<button type="button" onClick=${pre.add} style="display: inline-flex; align-items: center; gap: 6px; height: 44px; padding: 0 16px 0 12px; border: 1px solid #C9D5DD; border-radius: 12px; background: #FFFFFF; color: #003350; font-family: inherit; font-size: 14.5px; font-weight: 700; white-space: nowrap; cursor: pointer"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"></path><path d="M12 5v14"></path></svg>Add</button>
</div>
${(pre.hasErr) ? html`<span role="alert" style="display: flex; align-items: center; gap: 6px; font-size: 13px; line-height: 18px; font-weight: 600; color: #A81433"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex: none"><circle cx="12" cy="12" r="10"></circle><line x1="12" x2="12" y1="8" y2="12"></line><line x1="12" x2="12.01" y1="16" y2="16"></line></svg>${pre.err}</span>` : null}
</div>
` : null}
${(pre.off) ? html`<p style="margin: 0; display: flex; align-items: center; gap: 8px; padding: 10px 12px; border-radius: 10px; background: #F2F5F8; font-size: 13.5px; line-height: 19px; font-weight: 600; color: #3E5566"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#003350" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex: none"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg>${pre.offText}</p>` : null}
${(pre.showEdit) ? html`
<ul aria-label="Pre-order sub-categories" style="margin: 0; padding: 0; list-style: none; display: flex; flex-wrap: wrap; gap: 8px">
${(pre.items).map((c) => html`<li style="display: inline-flex; align-items: center; height: 34px; box-sizing: border-box; padding: 0 2px 0 12px; border-radius: 999px; background: #F2F5F8; border: 1px solid #E3E9EE; font-size: 13.5px; font-weight: 600; white-space: nowrap">${c.name}<button type="button" aria-label=${c.edit} onClick=${c.onEdit} style="width: 28px; height: 28px; margin-left: 4px; border: 0; border-radius: 50%; background: none; color: #3E5566; display: inline-flex; align-items: center; justify-content: center; padding: 0; cursor: pointer"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"></path></svg></button><button type="button" aria-label=${c.remove} onClick=${c.onRemove} style="width: 28px; height: 28px; border: 0; border-radius: 50%; background: none; color: #3E5566; display: inline-flex; align-items: center; justify-content: center; padding: 0; cursor: pointer"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></button></li>`)}
</ul>
` : null}
${(pre.showReadOnly) ? html`
<ul aria-label="Pre-order sub-categories, not in use" style="margin: 0; padding: 0; list-style: none; display: flex; flex-wrap: wrap; gap: 8px">
${(pre.items).map((c) => html`<li style="display: inline-flex; align-items: center; height: 32px; box-sizing: border-box; padding: 0 12px; border-radius: 999px; background: #F2F5F8; border: 1px solid #EDF1F4; font-size: 13.5px; font-weight: 600; color: #5B6E7C; white-space: nowrap">${c.name}</li>`)}
</ul>
` : null}
${(pre.showEmpty) ? html`<div style="display: flex; align-items: center; gap: 12px; padding: 16px; border: 1px dashed #C9D5DD; border-radius: 12px"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#003350" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex: none"><path d="M8 2v4"></path><path d="M16 2v4"></path><path d="M21 13V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8"></path><path d="M3 10h18"></path><path d="M16 19h6"></path><path d="M19 16v6"></path></svg><div style="display: flex; flex-direction: column; gap: 2px"><span style="font-size: 14.5px; font-weight: 700">No pre-order sub-categories yet</span><span style="font-size: 13.5px; line-height: 19px; color: #3E5566">Add one above. The vendor adds pre-order items under these, separate from regular items.</span></div></div>` : null}
</div>
</div>

</section>
</div>`;
};

// ---- src/templates/view.js
// Generated from design-source/SP-View.dc.html by tools/convert.py, then edited by hand.
T.view = function (V) {
  const { subcats, pre, preCount, regCount, hasPre, noPre, p, photo, status, togglePause, chips, hoursLines, qr, viewQr, viewTnc } = V;
  return html`<div style="min-height: 100vh; display: flex; flex-wrap: wrap; align-items: stretch; background: #F2F5F8; color: #003350; font-family: 'DM Sans', system-ui, -apple-system, 'Segoe UI', sans-serif">

<aside style="flex: 1 1 264px; box-sizing: border-box; display: flex; flex-direction: column; gap: 20px; padding: 20px 16px; background: #FFFFFF; border-right: 1px solid #E3E9EE">
<div style="display: flex; align-items: center; height: 44px; padding: 0 8px"><img src="img/020255d0e8cea355dda4b470cdcf6710.png" alt="Nivasi" style="height: 30px; width: auto" /></div>
<nav aria-label="Admin" style="display: flex; flex-direction: column; gap: 2px">
<a href="#" style="display: flex; align-items: center; gap: 12px; height: 44px; padding: 0 12px; border-radius: 12px; color: #3E5566; font-size: 14.5px; font-weight: 600; text-decoration: none; white-space: nowrap"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5B6E7C" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="7" height="9" x="3" y="3" rx="1"></rect><rect width="7" height="5" x="14" y="3" rx="1"></rect><rect width="7" height="9" x="14" y="12" rx="1"></rect><rect width="7" height="5" x="3" y="16" rx="1"></rect></svg>Dashboard</a>
<a href="#" style="display: flex; align-items: center; gap: 12px; height: 44px; padding: 0 12px; border-radius: 12px; color: #3E5566; font-size: 14.5px; font-weight: 600; text-decoration: none; white-space: nowrap"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5B6E7C" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>Residents</a>
<a href="#providers" aria-current="page" style="display: flex; align-items: center; gap: 12px; height: 44px; padding: 0 10px 0 12px; border-radius: 12px; background: #DCE6EE; color: #003350; font-size: 14.5px; font-weight: 700; text-decoration: none; white-space: nowrap"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#003350" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.910a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg>Service Providers<span style="margin-left: auto; min-width: 20px; height: 20px; box-sizing: border-box; padding: 0 6px; border-radius: 999px; background: #E14062; color: #FFFFFF; font-size: 11px; font-weight: 800; display: inline-flex; align-items: center; justify-content: center">99+</span></a>
<a href="#" style="display: flex; align-items: center; gap: 12px; height: 44px; padding: 0 12px; border-radius: 12px; color: #3E5566; font-size: 14.5px; font-weight: 600; text-decoration: none; white-space: nowrap"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5B6E7C" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path><path d="m12 6.5 1.2 2.4 2.6.4-1.9 1.8.5 2.6-2.4-1.3-2.4 1.3.5-2.6-1.9-1.8 2.6-.4z"></path></svg>Review Management</a>
<a href="#" style="display: flex; align-items: center; gap: 12px; height: 44px; padding: 0 12px; border-radius: 12px; color: #3E5566; font-size: 14.5px; font-weight: 600; text-decoration: none; white-space: nowrap"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5B6E7C" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><path d="M3 6h18"></path><path d="M16 10a4 4 0 0 1-8 0"></path></svg>Buy & Sell</a>
<a href="#" style="display: flex; align-items: center; gap: 12px; height: 44px; padding: 0 12px; border-radius: 12px; color: #3E5566; font-size: 14.5px; font-weight: 600; text-decoration: none; white-space: nowrap"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5B6E7C" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"></path><path d="M14 2v4a2 2 0 0 0 2 2h4"></path><path d="M10 9H8"></path><path d="M16 13H8"></path><path d="M16 17H8"></path></svg>Reports</a>
<a href="#" style="display: flex; align-items: center; gap: 12px; height: 44px; padding: 0 12px; border-radius: 12px; color: #3E5566; font-size: 14.5px; font-weight: 600; text-decoration: none; white-space: nowrap"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5B6E7C" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"></path><rect x="6" y="14" width="12" height="8" rx="1"></rect></svg>Print Pin</a>
<a href="#" style="display: flex; align-items: center; gap: 12px; height: 44px; padding: 0 12px; border-radius: 12px; color: #3E5566; font-size: 14.5px; font-weight: 600; text-decoration: none; white-space: nowrap"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5B6E7C" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 2v2"></path><path d="M7 22v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2"></path><path d="M8 2v2"></path><circle cx="12" cy="11" r="3"></circle><rect x="3" y="4" width="18" height="18" rx="2"></rect></svg>Preboard Phone numbers</a>
<a href="#" style="display: flex; align-items: center; gap: 12px; height: 44px; padding: 0 12px; border-radius: 12px; color: #3E5566; font-size: 14.5px; font-weight: 600; text-decoration: none; white-space: nowrap"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5B6E7C" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.268 21a2 2 0 0 0 3.464 0"></path><path d="M22 8c0-2.3-.8-4.3-2-6"></path><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"></path><path d="M4 2C2.8 3.7 2 5.7 2 8"></path></svg>Push Notification</a>
<button type="button" aria-expanded="false" style="display: flex; align-items: center; gap: 12px; width: 100%; height: 44px; padding: 0 12px; border: 0; border-radius: 12px; background: none; color: #3E5566; font-size: 14.5px; font-weight: 600; text-align: left; white-space: nowrap"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5B6E7C" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z"></path><rect x="3" y="14" width="7" height="7" rx="1"></rect><circle cx="17.5" cy="17.5" r="3.5"></circle></svg>Categories<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5B6E7C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="margin-left: auto"><path d="m6 9 6 6 6-6"></path></svg></button>
<a href="#" style="display: flex; align-items: center; gap: 12px; height: 44px; padding: 0 12px; border-radius: 12px; color: #3E5566; font-size: 14.5px; font-weight: 600; text-decoration: none; white-space: nowrap"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5B6E7C" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"></path></svg>Special Badge</a>
<button type="button" aria-expanded="false" style="display: flex; align-items: center; gap: 12px; width: 100%; height: 44px; padding: 0 12px; border: 0; border-radius: 12px; background: none; color: #3E5566; font-size: 14.5px; font-weight: 600; text-align: left; white-space: nowrap"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5B6E7C" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"></path><circle cx="7.5" cy="7.5" r=".5"></circle></svg>Offer Management<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5B6E7C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="margin-left: auto"><path d="m6 9 6 6 6-6"></path></svg></button>
</nav>
<div style="margin-top: auto; display: flex; flex-direction: column; gap: 12px; padding-top: 16px; border-top: 1px solid #EDF1F4">
<div style="height: 36px; display: flex; align-items: center; justify-content: center; border: 1px dashed #C9D5DD; border-radius: 10px; font-size: 12.5px; font-weight: 600; color: #5B6E7C; white-space: nowrap">[ekam illam logo]</div>
<div style="display: flex; align-items: center; gap: 10px; padding-left: 4px">
<span style="width: 36px; height: 36px; flex: none; border-radius: 50%; background: #EEF3F7; display: flex; align-items: center; justify-content: center"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#003350" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4.5"></circle><path d="M20 21a8 8 0 0 0-16 0"></path></svg></span>
<span style="flex: 1; min-width: 0; font-size: 13.5px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">admin@example.com</span>
<button type="button" aria-label="Log out" style="width: 44px; height: 44px; flex: none; border: 0; border-radius: 12px; background: none; color: #3E5566; display: flex; align-items: center; justify-content: center; padding: 0"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><path d="m16 17 5-5-5-5"></path><path d="M21 12H9"></path></svg></button>
</div>
</div>
</aside>

<main style="flex: 999 1 560px; min-width: 0; box-sizing: border-box; padding: 24px 32px 40px; display: flex; flex-direction: column; gap: 20px">

<nav aria-label="Breadcrumb" style="display: flex; align-items: center; gap: 6px; font-size: 13.5px; font-weight: 600; color: #3E5566; white-space: nowrap"><a href="#providers" style="display: inline-flex; align-items: center; gap: 4px; color: #003350; text-decoration: none"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"></path></svg>Service Providers</a><span aria-hidden="true" style="color: #B3C2CB">/</span><span aria-current="page">${p.businessName}</span></nav>

<section aria-label="Summary" style="display: flex; flex-wrap: wrap; align-items: center; gap: 20px; padding: 20px; background: #FFFFFF; border: 1px solid #E3E9EE; border-radius: 16px">
<img src=${photo} alt=${"Store photo of " + p.businessName} style="width: 220px; height: 92px; flex: none; object-fit: cover; border-radius: 12px" />
<div style="flex: 1 1 320px; min-width: 0; display: flex; flex-direction: column; gap: 8px">
<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px"><h1 style="margin: 0; font-size: 28px; font-weight: 700; letter-spacing: -0.02em; white-space: nowrap">${p.businessName}</h1><span style="display: inline-flex; align-items: center; gap: 7px; height: 28px; padding: 0 12px; border-radius: 999px; background: #F2F5F8; font-size: 13.5px; font-weight: 700; white-space: nowrap"><span style="width: 8px; height: 8px; border-radius: 50%; background: ${status.dot}"></span>${status.label}</span></div>
<span style="font-size: 14px; color: #3E5566; overflow-wrap: anywhere; font-variant-numeric: tabular-nums">${p.summaryLine}</span>
<div style="display: flex; flex-wrap: wrap; gap: 8px">
<span style="display: inline-flex; align-items: center; height: 28px; padding: 0 10px; border-radius: 8px; background: #F2F5F8; font-size: 13px; font-weight: 700; color: #3E5566; white-space: nowrap">Products & Services</span>
<span style="display: inline-flex; align-items: center; height: 28px; padding: 0 10px; border-radius: 8px; background: #F2F5F8; font-size: 13px; font-weight: 700; color: #3E5566; white-space: nowrap">Order position ${p.orderPosition}</span>
${chips}
</div>
</div>
<div style="display: flex; flex-wrap: wrap; gap: 10px">
<button type="button" onClick=${togglePause} style="display: inline-flex; align-items: center; gap: 8px; height: 44px; padding: 0 16px; border: 1px solid #C9D5DD; border-radius: 12px; background: #FFFFFF; color: #003350; font-size: 14.5px; font-weight: 700; white-space: nowrap">${status.btn}</button>
<a href="#edit" style="display: inline-flex; align-items: center; gap: 8px; height: 44px; box-sizing: border-box; padding: 0 20px 0 16px; border-radius: 12px; background: #003350; color: #FFFFFF; font-size: 14.5px; font-weight: 700; text-decoration: none; white-space: nowrap"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"></path><path d="m15 5 4 4"></path></svg>Edit</a>
</div>
</section>

<div style="display: flex; flex-wrap: wrap; align-items: flex-start; gap: 20px">

<div style="flex: 999 1 560px; min-width: 0; display: flex; flex-direction: column; gap: 20px">

<section aria-labelledby="v-business" style="display: flex; flex-direction: column; gap: 18px; padding: 24px; background: #FFFFFF; border: 1px solid #E3E9EE; border-radius: 16px">
<h2 id="v-business" style="margin: 0; font-size: 20px; font-weight: 700; letter-spacing: -0.01em">Business</h2>
<dl style="margin: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 18px 24px">
<div style="display: flex; flex-direction: column; gap: 4px; min-width: 0"><dt style="font-size: 12.5px; font-weight: 700; color: #5B6E7C">Business Name</dt>${T.dd(p.businessName)}</div>
<div style="display: flex; flex-direction: column; gap: 4px; min-width: 0"><dt style="font-size: 12.5px; font-weight: 700; color: #5B6E7C">Business Type</dt>${T.dd(p.businessType)}</div>
<div style="display: flex; flex-direction: column; gap: 4px; min-width: 0"><dt style="font-size: 12.5px; font-weight: 700; color: #5B6E7C">Service Category</dt>${T.dd(p.serviceCategory)}</div>
<div style="display: flex; flex-direction: column; gap: 4px; min-width: 0"><dt style="font-size: 12.5px; font-weight: 700; color: #5B6E7C">Product Category</dt>${T.dd(p.productCategory)}</div>
<div style="display: flex; flex-direction: column; gap: 4px; min-width: 0"><dt style="font-size: 12.5px; font-weight: 700; color: #5B6E7C">Special Badge</dt>${T.dd(p.specialBadge)}</div>
<div style="display: flex; flex-direction: column; gap: 4px; min-width: 0"><dt style="font-size: 12.5px; font-weight: 700; color: #5B6E7C">Youtube / Insta link</dt>${T.dd(p.social)}</div>
<div style="display: flex; flex-direction: column; gap: 4px; min-width: 0"><dt style="font-size: 12.5px; font-weight: 700; color: #5B6E7C">Service Start Price</dt>${T.dd(p.priceStart)}</div>
<div style="display: flex; flex-direction: column; gap: 4px; min-width: 0"><dt style="font-size: 12.5px; font-weight: 700; color: #5B6E7C">Service End Price</dt>${T.dd(p.priceEnd)}</div>
<div style="grid-column: 1 / -1; display: flex; flex-direction: column; gap: 4px; min-width: 0"><dt style="font-size: 12.5px; font-weight: 700; color: #5B6E7C">Description</dt>${T.dd(p.description)}</div>
</dl>
</section>

<section aria-labelledby="v-subcats" style="display: flex; flex-direction: column; gap: 16px; padding: 24px; background: #FFFFFF; border: 1px solid #E3E9EE; border-radius: 16px">
<h2 id="v-subcats" style="margin: 0; font-size: 20px; font-weight: 700; letter-spacing: -0.01em">Sub-categories</h2>
<div role="group" aria-labelledby="v-sc-reg" style="display: flex; flex-direction: column; gap: 10px">
<h3 id="v-sc-reg" style="margin: 0; display: flex; align-items: center; gap: 8px; font-size: 15px; font-weight: 700; white-space: nowrap"><span style="width: 28px; height: 28px; flex: none; border-radius: 50%; background: #EEF3F7; display: flex; align-items: center; justify-content: center"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#003350" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><path d="M3 6h18"></path><path d="M16 10a4 4 0 0 1-8 0"></path></svg></span>Regular orders<span style="height: 24px; padding: 0 9px; border-radius: 999px; background: #F2F5F8; font-size: 13px; font-weight: 700; color: #3E5566; display: inline-flex; align-items: center">${regCount}</span></h3>
<ul aria-label="Regular-order sub-categories" style="margin: 0; padding: 0; list-style: none; display: flex; flex-wrap: wrap; gap: 8px">
${(subcats).map((c) => html`<li style="display: inline-flex; align-items: center; height: 32px; padding: 0 12px; border-radius: 999px; background: #F2F5F8; border: 1px solid #E3E9EE; font-size: 13.5px; font-weight: 600; white-space: nowrap">${c}</li>`)}
</ul>
</div>
<div style="height: 1px; background: #EDF1F4"></div>
<div role="group" aria-labelledby="v-sc-pre" style="display: flex; flex-direction: column; gap: 10px">
<h3 id="v-sc-pre" style="margin: 0; display: flex; align-items: center; gap: 8px; font-size: 15px; font-weight: 700; white-space: nowrap"><span style="width: 28px; height: 28px; flex: none; border-radius: 50%; background: #EEF3F7; display: flex; align-items: center; justify-content: center"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#003350" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5"></path><path d="M16 2v4"></path><path d="M8 2v4"></path><path d="M3 10h5"></path><path d="M17.5 17.5 16 16.3V14"></path><circle cx="16" cy="16" r="6"></circle></svg></span>Pre-orders<span style="height: 24px; padding: 0 9px; border-radius: 999px; background: #F2F5F8; font-size: 13px; font-weight: 700; color: #3E5566; display: inline-flex; align-items: center">${preCount}</span></h3>
${(hasPre) ? html`<ul aria-label="Pre-order sub-categories" style="margin: 0; padding: 0; list-style: none; display: flex; flex-wrap: wrap; gap: 8px">
${(pre).map((c) => html`<li style="display: inline-flex; align-items: center; height: 32px; padding: 0 12px; border-radius: 999px; background: #F2F5F8; border: 1px solid #E3E9EE; font-size: 13.5px; font-weight: 600; white-space: nowrap">${c}</li>`)}
</ul>` : null}
${(noPre) ? html`<p style="margin: 0; font-size: 14.5px; font-weight: 500; color: #5B6E7C">Not added</p>` : null}
</div>
</section>

<section aria-labelledby="v-orders" style="display: flex; flex-direction: column; gap: 18px; padding: 24px; background: #FFFFFF; border: 1px solid #E3E9EE; border-radius: 16px">
<h2 id="v-orders" style="margin: 0; font-size: 20px; font-weight: 700; letter-spacing: -0.01em">Orders & delivery</h2>
<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px">
${T.tile("Allow Order", "Regular ordering", p.allowOrder)}
${T.tile("Allow Pre-order", "Pre-ordering", p.allowPre)}
</div>
<dl style="margin: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 18px 24px">
<div style="display: flex; flex-direction: column; gap: 4px; min-width: 0"><dt style="font-size: 12.5px; font-weight: 700; color: #5B6E7C">Delivery duration · regular orders</dt>${T.dd(p.durationText)}</div>
<div style="grid-column: span 2; display: flex; flex-direction: column; gap: 4px; min-width: 0"><dt style="font-size: 12.5px; font-weight: 700; color: #5B6E7C">Order Acceptance · pre-orders</dt>${T.dd(p.acceptText)}</div>
<div style="display: flex; flex-direction: column; gap: 4px; min-width: 0"><dt style="font-size: 12.5px; font-weight: 700; color: #5B6E7C">Order position</dt>${T.dd(p.orderPosition)}</div>
<div style="display: flex; flex-direction: column; gap: 4px; min-width: 0"><dt style="font-size: 12.5px; font-weight: 700; color: #5B6E7C">Minimum order amount</dt>${T.dd(p.minOrder)}</div>
<div style="display: flex; flex-direction: column; gap: 4px; min-width: 0"><dt style="font-size: 12.5px; font-weight: 700; color: #5B6E7C">Delivery fee</dt>${T.dd(p.deliveryFee)}</div>
</dl>
<ul style="margin: 0; padding: 0; list-style: none; display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 6px 28px">
${T.flag("Long Duration Orders", p.longDur)}
${T.flag("Enable Repeat Escalations", p.repeatEsc)}
${T.flag("Internally Managed Deliveries", p.imd)}
</ul>
</section>

<section aria-labelledby="v-settings" style="display: flex; flex-direction: column; gap: 14px; padding: 24px; background: #FFFFFF; border: 1px solid #E3E9EE; border-radius: 16px">
<h2 id="v-settings" style="margin: 0; font-size: 20px; font-weight: 700; letter-spacing: -0.01em">More settings</h2>
<ul style="margin: 0; padding: 0; list-style: none; display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 6px 28px">
${T.flag("Activate Number Masking", p.masking)}
${T.flag("Allow Hidden Price", p.hiddenPrice)}
${T.flag("Display Special T&C for this store", p.specialTnc)}
${T.flag("Allow Food Type Classification", p.foodType)}
</ul>
</section>

<section aria-labelledby="v-escalation" style="display: flex; flex-direction: column; gap: 14px; padding: 24px; background: #FFFFFF; border: 1px solid #E3E9EE; border-radius: 16px">
<h2 id="v-escalation" style="margin: 0; font-size: 20px; font-weight: 700; letter-spacing: -0.01em">Escalation phones</h2>
<dl style="margin: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 18px 24px">
<div style="display: flex; flex-direction: column; gap: 4px; min-width: 0"><dt style="font-size: 12.5px; font-weight: 700; color: #5B6E7C">Escalation Phone 1</dt>${T.dd(p.esc1Text)}</div>
<div style="display: flex; flex-direction: column; gap: 4px; min-width: 0"><dt style="font-size: 12.5px; font-weight: 700; color: #5B6E7C">Escalation Phone 2</dt>${T.dd(p.esc2Text)}</div>
<div style="display: flex; flex-direction: column; gap: 4px; min-width: 0"><dt style="font-size: 12.5px; font-weight: 700; color: #5B6E7C">Escalation Phone 3</dt>${T.dd(p.esc3Text)}</div>
</dl>
</section>

</div>

<div style="flex: 1 1 340px; min-width: 0; display: flex; flex-direction: column; gap: 20px">

<section aria-labelledby="v-profile" style="display: flex; flex-direction: column; gap: 16px; padding: 24px; background: #FFFFFF; border: 1px solid #E3E9EE; border-radius: 16px">
<h2 id="v-profile" style="margin: 0; font-size: 20px; font-weight: 700; letter-spacing: -0.01em">Profile</h2>
<dl style="margin: 0; display: flex; flex-direction: column; gap: 14px">
<div style="display: flex; flex-direction: column; gap: 4px"><dt style="font-size: 12.5px; font-weight: 700; color: #5B6E7C">Name</dt>${T.dd(p.fullName)}</div>
<div style="display: flex; flex-direction: column; gap: 4px"><dt style="font-size: 12.5px; font-weight: 700; color: #5B6E7C">Name Suffix</dt>${T.dd(p.nameSuffix)}</div>
<div style="display: flex; flex-direction: column; gap: 4px"><dt style="font-size: 12.5px; font-weight: 700; color: #5B6E7C">Phone</dt>${T.dd(p.phoneText)}</div>
<div style="display: flex; flex-direction: column; gap: 4px"><dt style="font-size: 12.5px; font-weight: 700; color: #5B6E7C">Email</dt>${T.dd(p.email)}</div>
<div style="display: flex; flex-direction: column; gap: 4px"><dt style="font-size: 12.5px; font-weight: 700; color: #5B6E7C">Title</dt>${T.dd(p.title)}</div>
<div style="display: flex; flex-direction: column; gap: 4px"><dt style="font-size: 12.5px; font-weight: 700; color: #5B6E7C">Preferred Language</dt>${T.dd(p.language)}</div>
</dl>
</section>

<section aria-labelledby="v-location" style="display: flex; flex-direction: column; gap: 16px; padding: 24px; background: #FFFFFF; border: 1px solid #E3E9EE; border-radius: 16px">
<h2 id="v-location" style="margin: 0; font-size: 20px; font-weight: 700; letter-spacing: -0.01em">Location</h2>
<dl style="margin: 0; display: flex; flex-direction: column; gap: 14px">
<div style="display: flex; flex-direction: column; gap: 4px"><dt style="font-size: 12.5px; font-weight: 700; color: #5B6E7C">Address</dt>${T.dd(p.address)}</div>
<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px">
<div style="display: flex; flex-direction: column; gap: 4px"><dt style="font-size: 12.5px; font-weight: 700; color: #5B6E7C">Latitude</dt>${T.dd(p.lat)}</div>
<div style="display: flex; flex-direction: column; gap: 4px"><dt style="font-size: 12.5px; font-weight: 700; color: #5B6E7C">Longitude</dt>${T.dd(p.lng)}</div>
</div>
<div style="display: flex; flex-direction: column; gap: 4px; min-width: 0"><dt style="font-size: 12.5px; font-weight: 700; color: #5B6E7C">Location URL</dt>${p.locationUrl ? html`<dd style="margin: 0; font-size: 14.5px; font-weight: 600; overflow-wrap: anywhere"><a href=${p.locationUrl} target="_blank" rel="noopener" style="color: #003350; text-underline-offset: 3px">${p.locationUrl.replace(/^https?:\/\//, "")}</a></dd>` : T.dd("")}</div>
<div style="display: flex; flex-direction: column; gap: 4px"><dt style="font-size: 12.5px; font-weight: 700; color: #5B6E7C">Business hours</dt><dd style="margin: 0; display: flex; align-items: center; gap: 8px; font-size: 14.5px; font-weight: 600; white-space: nowrap"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#3E5566" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex: none"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg><span style="display: flex; flex-direction: column; gap: 2px; white-space: normal">${hoursLines.map((l) => html`<span>${l}</span>`)}</span></dd></div>
<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px">
<div style="display: flex; flex-direction: column; gap: 4px"><dt style="font-size: 12.5px; font-weight: 700; color: #5B6E7C">Service Location</dt>${T.dd(p.serviceLocation)}</div>
<div style="display: flex; flex-direction: column; gap: 4px"><dt style="font-size: 12.5px; font-weight: 700; color: #5B6E7C">Resides in the Community</dt>${T.dd(p.residesText)}</div>
</div>
</dl>
</section>

<section aria-labelledby="v-referral" style="display: flex; flex-direction: column; gap: 16px; padding: 24px; background: #FFFFFF; border: 1px solid #E3E9EE; border-radius: 16px">
<h2 id="v-referral" style="margin: 0; font-size: 20px; font-weight: 700; letter-spacing: -0.01em">Referral</h2>
<dl style="margin: 0; display: flex; flex-direction: column; gap: 14px">
<div style="display: flex; flex-direction: column; gap: 4px"><dt style="font-size: 12.5px; font-weight: 700; color: #5B6E7C">Referred By</dt>${T.dd(p.referredBy)}</div>
<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px">
<div style="display: flex; flex-direction: column; gap: 4px"><dt style="font-size: 12.5px; font-weight: 700; color: #5B6E7C">Refer Anonymously</dt>${T.dd(p.referAnonText)}</div>
<div style="display: flex; flex-direction: column; gap: 4px"><dt style="font-size: 12.5px; font-weight: 700; color: #5B6E7C">Referrer Availed Service</dt>${T.dd(p.referAvailedText)}</div>
</div>
</dl>
</section>

<section aria-labelledby="v-payments" style="display: flex; flex-direction: column; gap: 16px; padding: 24px; background: #FFFFFF; border: 1px solid #E3E9EE; border-radius: 16px">
<h2 id="v-payments" style="margin: 0; font-size: 20px; font-weight: 700; letter-spacing: -0.01em">Payments</h2>
<dl style="margin: 0; display: flex; flex-direction: column; gap: 14px">
<div style="display: flex; flex-direction: column; gap: 4px"><dt style="font-size: 12.5px; font-weight: 700; color: #5B6E7C">UPI ID</dt>${T.dd(p.upi)}</div>
<div style="display: flex; flex-direction: column; gap: 6px"><dt style="font-size: 12.5px; font-weight: 700; color: #5B6E7C">UPI QR code</dt><dd style="margin: 0; display: flex; align-items: center; gap: 12px">${qr ? html`<img src=${qr} alt="UPI QR code" style="width: 72px; height: 72px; flex: none; object-fit: cover; border-radius: 12px; border: 1px solid #E3E9EE" />` : html`<span style="width: 72px; height: 72px; flex: none; border-radius: 12px; background: #F2F5F8; border: 1px solid #E3E9EE; display: flex; align-items: center; justify-content: center"><svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#003350" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="5" height="5" x="3" y="3" rx="1"></rect><rect width="5" height="5" x="16" y="3" rx="1"></rect><rect width="5" height="5" x="3" y="16" rx="1"></rect><path d="M21 16h-3a2 2 0 0 0-2 2v3"></path><path d="M21 21v.01"></path><path d="M12 7v3a2 2 0 0 1-2 2H7"></path><path d="M3 12h.01"></path><path d="M12 3h.01"></path><path d="M12 16v.01"></path><path d="M16 12h1"></path><path d="M21 12v.01"></path><path d="M12 21v-1"></path></svg></span>`}<button type="button" onClick=${viewQr} style="height: 40px; padding: 0 14px; border: 1px solid #C9D5DD; border-radius: 12px; background: #FFFFFF; color: #003350; font-size: 14px; font-weight: 700; white-space: nowrap">View QR</button></dd></div>
<div style="display: flex; flex-direction: column; gap: 4px"><dt style="font-size: 12.5px; font-weight: 700; color: #5B6E7C">Activate Pre-payment</dt>${T.dd(p.prepayText)}</div>
</dl>
</section>

<section aria-labelledby="v-docs" style="display: flex; flex-direction: column; gap: 16px; padding: 24px; background: #FFFFFF; border: 1px solid #E3E9EE; border-radius: 16px">
<h2 id="v-docs" style="margin: 0; font-size: 20px; font-weight: 700; letter-spacing: -0.01em">Documents</h2>
<dl style="margin: 0; display: flex; flex-direction: column; gap: 14px">
<div style="display: flex; flex-direction: column; gap: 6px; min-width: 0"><dt style="font-size: 12.5px; font-weight: 700; color: #5B6E7C">Terms & Conditions</dt>${p.tnc ? html`<dd style="margin: 0; display: flex; align-items: center; gap: 10px; min-width: 0; padding: 8px 8px 8px 12px; border: 1px solid #E3E9EE; border-radius: 12px"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#003350" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex: none"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"></path><path d="M14 2v4a2 2 0 0 0 2 2h4"></path><path d="M16 13H8"></path><path d="M16 17H8"></path></svg><span style="flex: 1; min-width: 0; font-size: 13.5px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">${p.tnc}</span><button type="button" aria-label="View Terms & Conditions" onClick=${viewTnc} style="width: 36px; height: 36px; flex: none; border: 0; border-radius: 10px; background: none; color: #3E5566; display: flex; align-items: center; justify-content: center; padding: 0"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path><circle cx="12" cy="12" r="3"></circle></svg></button></dd>` : T.dd("", "Not uploaded")}</div>
<div style="display: flex; flex-direction: column; gap: 4px"><dt style="font-size: 12.5px; font-weight: 700; color: #5B6E7C">Approval Document</dt>${T.dd(p.approval, "Not uploaded")}</div>
</dl>
</section>

<section aria-labelledby="v-notes" style="display: flex; flex-direction: column; gap: 12px; padding: 24px; background: #FFFFFF; border: 1px solid #E3E9EE; border-radius: 16px">
<h2 id="v-notes" style="margin: 0; display: flex; align-items: center; gap: 8px; font-size: 20px; font-weight: 700; letter-spacing: -0.01em">Private notes<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5B6E7C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg></h2>
<p style="margin: 0; font-size: 14px; line-height: 20px; color: #3E5566; white-space: pre-line; overflow-wrap: anywhere">${p.notes || "Not added"}</p>
</section>

</div>
</div>
</main>
</div>`;
};

// ---- src/screens/edit.js
// Service Provider · Edit (canvas SP-Edit.dc.html). Works on S.draft; Save validates and copies it to S.saved.
const EDIT_SECTIONS = ['profile', 'business', 'location', 'referral', 'orders', 'subcategories', 'payments', 'settings', 'escalation', 'documents', 'notes'];
const TEXT_FIELDS = ['nameSuffix', 'firstName', 'lastName', 'phone', 'email', 'title', 'businessName', 'social', 'priceStart', 'priceEnd',
  'description', 'address', 'lat', 'lng', 'locationUrl', 'upi', 'esc1Phone', 'esc1Name', 'esc2Phone', 'esc2Name', 'esc3Phone', 'esc3Name', 'notes'];
const CHECK_FIELDS = ['premises', 'home', 'referAnon', 'referAvailed', 'masking', 'hiddenPrice', 'specialTnc', 'foodType', 'prepay'];
const TAB_STYLE = 'display: inline-flex; align-items: center; gap: 6px; height: 36px; padding: 0 12px; border-radius: 10px; font-size: 13.5px; text-decoration: none; white-space: nowrap; ';

SC.Edit = class extends Component {
  constructor(props) {
    super(props);
    this.state = { active: 'profile' };
    this.inputs = {};
    this.onScroll = () => {
      let active = EDIT_SECTIONS[0];
      for (const id of EDIT_SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) active = id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) active = EDIT_SECTIONS[EDIT_SECTIONS.length - 1];
      if (active !== this.state.active) this.setState({ active });
    };
  }
  componentDidMount() {
    window.addEventListener('scroll', this.onScroll, { passive: true });
    this.onScroll();
  }
  componentWillUnmount() { window.removeEventListener('scroll', this.onScroll); }

  render() {
    const d = S.ensureDraft();
    const errs = S.errors;
    const set = (patch) => S.setDraft(patch);

    const f = {};
    TEXT_FIELDS.forEach((k) => {
      f[k] = {
        value: d[k] || '',
        onInput: (e) => set({ [k]: e.currentTarget.value }),
        bd: errs[k] ? '#A81433' : '#C9D5DD',
        err: T.fieldError(errs[k])
      };
    });
    const c = {};
    CHECK_FIELDS.forEach((k) => { c[k] = { on: !!d[k], toggle: () => set({ [k]: !d[k] }) }; });
    c.residesYes = { on: d.resides === 'yes', toggle: () => set({ resides: 'yes' }) };
    c.residesNo = { on: d.resides !== 'yes', toggle: () => set({ resides: 'no' }) };

    const nav = {};
    EDIT_SECTIONS.forEach((id) => {
      nav[id] = TAB_STYLE + (id === this.state.active ? 'background: #DCE6EE; color: #003350; font-weight: 800' : 'color: #3E5566; font-weight: 700');
    });

    const pick = (key) => () => { if (this.inputs[key]) this.inputs[key].click(); };
    const fileInput = (key, accept, onFile) => html`<input type="file" accept=${accept} hidden ref=${(el) => { this.inputs[key] = el; }} onChange=${(e) => {
      const file = e.currentTarget.files && e.currentTarget.files[0];
      e.currentTarget.value = '';
      if (!file) return;
      if (file.size > 5 * 1024 * 1024) { S.say('That file is over 5MB. Choose a smaller one.', 'error'); return; }
      onFile(file);
    }} />`;

    return T.edit({
      yes: true,
      f, c, nav,
      name: S.saved.businessName || 'Service provider',
      title: 'Edit ' + (S.saved.businessName || 'service provider'),
      save: () => S.save(),
      hoursLines: F.hoursLines(d.hours),
      photo: d.photo,
      pickPhoto: pick('photo'),
      qr: d.qr,
      pickQr: pick('qr'),
      tnc: d.tnc,
      viewTnc: () => S.say('File previews aren’t available in this prototype.'),
      deleteTnc: () => set({ tnc: '' }),
      approval: d.approval,
      pickApproval: pick('approval'),
      deleteApproval: () => set({ approval: '' }),
      subcats: [],
      imports: {
        AdminPreorder: html`<${SC.Orders} value=${d} errors=${errs} onChange=${set} />`,
        Subcategories: html`<${SC.Subcats} value=${d} onChange=${set} />`
      },
      files: html`${fileInput('photo', 'image/*', (file) => set({ photo: URL.createObjectURL(file) }))}${fileInput('qr', 'image/*', (file) => set({ qr: URL.createObjectURL(file) }))}${fileInput('approval', 'application/pdf,.pdf', (file) => set({ approval: file.name }))}`
    });
  }
};

// ---- src/screens/hours.js
// Set Business Hours modal (canvas BusinessHours.dc.html, states BH1–BH5).
// Works on its own copy of the hours; Save hands them to the Edit draft, Cancel or Close drops them.
SC.Hours = class extends Component {
  constructor(props) {
    super(props);
    const init = clone(props.init || { allDay: false, days: D.everyDay(600, 1200) });
    this.state = { days: init.days, allDay: !!init.allDay, copied: null, picker: props.picker || null };
    this.onDocClick = (e) => {
      if (!this.state.picker || !e.target.closest) return;
      if (e.target.closest('[aria-haspopup="dialog"]') || e.target.closest('[role="dialog"][aria-label]')) return;
      this.setState({ picker: null });
    };
  }
  componentDidMount() {
    document.addEventListener('click', this.onDocClick);
    if (this.dialogEl) this.dialogEl.focus({ preventScroll: true });
  }
  componentWillUnmount() { document.removeEventListener('click', this.onDocClick); }

  setDays(fn, extra) {
    const days = this.state.days.map((d) => ({ name: d.name, open: d.open, slots: d.slots.map((x) => ({ s: x.s, e: x.e })) }));
    fn(days);
    this.setState(Object.assign({ days }, extra || {}));
  }

  vals() {
    const s = this.state;
    const ring = '#B3C2CB';
    const fmt = F.time;
    const dur = (mins) => F.dur(Math.floor(mins / 60), mins % 60);
    const listJoin = (xs) => (xs.length < 2 ? xs.join('') : xs.slice(0, -1).join(', ') + ' and ' + xs[xs.length - 1]);

    const slotErr = (d, i) => {
      const x = d.slots[i];
      if (x.e <= x.s) return 'End time must be after start time.';
      for (let j = 0; j < d.slots.length; j++) {
        if (j === i) continue;
        const y = d.slots[j];
        if (y.e > y.s && x.s < y.e && y.s < x.e) return 'Overlaps another timing on ' + d.name + '.';
      }
      return '';
    };

    let errCount = 0;
    if (!s.allDay) s.days.forEach((d) => { if (d.open) d.slots.forEach((x, i) => { if (slotErr(d, i)) errCount++; }); });

    const iv = s.days.map((d) => (d.open ? d.slots.filter((x, i) => !slotErr(d, i)).map((x) => ({ s: x.s, e: x.e })).sort((a, b) => a.s - b.s) : []));
    const has = iv.map((l) => l.length > 0);
    const anyOpen = has.some(Boolean);
    const weekMins = iv.reduce((a, l) => a + l.reduce((b, x) => b + (x.e - x.s), 0), 0);
    const openDays = has.filter(Boolean).length;
    const openCount = s.days.filter((d) => d.open).length;

    const within = this.props.withinMins || 120;
    const lead = 'Example with Accept Orders Within ' + dur(within) + ':';
    const body = 'When Order Acceptance is “Accept Orders Within … of Placement”, only these hours count. Nights, closed days and breaks between timings are skipped.';
    let ex;
    if (s.allDay) {
      const t = 1170;
      const end = t + within;
      ex = { title: 'Used for pre-orders', body, hasExample: true, lead, main: 'An order placed at ' + fmt(t) + ' must be accepted by ' + fmt(end) + (end >= 1440 ? ' the next day.' : '.'), why: 'Every hour counts when the business is open 24/7.', bg: '#EEF3F7', fg: '#003350', bodyFg: '#3E5566' };
    } else if (errCount > 0) {
      ex = { title: 'Used for pre-orders', body: body + ' Fix the timings above to see an example.', hasExample: false, lead: '', main: '', why: '', bg: '#EEF3F7', fg: '#003350', bodyFg: '#3E5566' };
    } else if (!anyOpen) {
      ex = { title: 'No business hours to count', body: '“Accept Orders Within … of Placement” has no hours to count. Open at least one day, or turn on Available 24/7.', hasExample: false, lead: '', main: '', why: '', bg: '#FCC8D3', fg: '#A81433', bodyFg: '#A81433' };
    } else {
      let pd = -1;
      for (let d = 0; d < 7; d++) { if (has[d] && !has[(d + 1) % 7]) { pd = d; break; } }
      if (pd < 0) pd = has.indexOf(true);
      const last = iv[pd][iv[pd].length - 1];
      const t0 = last.e - last.s > 30 ? last.e - 30 : last.s;
      let rem = within;
      let d = pd;
      let t = t0;
      let k = 0;
      let due = null;
      let breaks = false;
      const used = [];
      const skipped = [];
      while (rem > 0 && k < 70) {
        if (!has[d] && k > 0 && skipped.indexOf(s.days[d].name) < 0) skipped.push(s.days[d].name);
        let pieces = 0;
        for (const x of iv[d]) {
          if (x.e <= t) continue;
          const from = Math.max(x.s, t);
          const take = Math.min(x.e - from, rem);
          if (take <= 0) continue;
          pieces++;
          const lastUsed = used[used.length - 1];
          if (lastUsed && lastUsed.d === d && lastUsed.k === k) lastUsed.m += take;
          else used.push({ d, k, m: take });
          rem -= take;
          if (rem === 0) { due = { d, t: from + take, k }; break; }
        }
        if (pieces > 1) breaks = true;
        if (rem === 0) break;
        d = (d + 1) % 7;
        t = 0;
        k++;
      }
      if (due) {
        const dueDay = (due.k >= 7 ? 'next ' : '') + s.days[due.d].name;
        let why = used.map((u) => dur(u.m) + ' on ' + s.days[u.d].name).join(' + ') + '.';
        if (skipped.length) why += ' ' + listJoin(skipped) + (skipped.length > 1 ? ' are closed, so they are skipped.' : ' is closed, so it is skipped.');
        if (breaks) why += ' The break between timings is skipped too.';
        ex = { title: 'Used for pre-orders', body, hasExample: true, lead, main: 'An order placed on ' + s.days[pd].name + ' at ' + fmt(t0) + ' must be accepted by ' + dueDay + ' at ' + fmt(due.t) + '.', why, bg: '#EEF3F7', fg: '#003350', bodyFg: '#3E5566' };
      } else {
        ex = { title: 'Used for pre-orders', body, hasExample: false, lead: '', main: '', why: '', bg: '#EEF3F7', fg: '#003350', bodyFg: '#3E5566' };
      }
    }

    const optStyle = (on) => ({ sel: on ? 'true' : 'false', bg: on ? '#DCE6EE' : '#FFFFFF', bd: on ? ring : '#E3E9EE', fw: on ? '800' : '600' });
    const emptyPk = { title: '', value: '', top: '0px', left: '0px', hours: [], mins: [], am: optStyle(false), pm: optStyle(false), done: () => {} };
    let pk = null;
    if (s.picker && !s.allDay) {
      const { d: pd2, i, f } = s.picker;
      const day = s.days[pd2];
      const x = day && day.open ? day.slots[i] : null;
      if (x) {
        const tv = x[f];
        const h24 = Math.floor(tv / 60);
        const m = tv % 60;
        const isPM = h24 >= 12;
        const h12 = h24 % 12 || 12;
        const setT = (nh, nm, npm) => this.setDays((Dd) => { Dd[pd2].slots[i][f] = ((nh % 12) + (npm ? 12 : 0)) * 60 + nm; });
        let top = 0;
        for (let j = 0; j < i; j++) top += 44 + (slotErr(day, j) ? 22 : 0) + 8;
        top += 50;
        const hours = [];
        for (let h = 1; h <= 12; h++) hours.push(Object.assign({ label: pad2(h), pick: () => setT(h, m, isPM) }, optStyle(h === h12)));
        const mins = [];
        for (let mm = 0; mm < 60; mm += 5) mins.push(Object.assign({ label: pad2(mm), pick: () => setT(h12, mm, isPM) }, optStyle(mm === m)));
        pk = {
          title: day.name + ' · ' + (f === 's' ? 'Start time' : 'End time'),
          value: fmt(tv),
          top: top + 'px',
          left: f === 'e' ? '168px' : '0px',
          hours, mins,
          am: Object.assign({ pick: () => setT(h12, m, false) }, optStyle(!isPM)),
          pm: Object.assign({ pick: () => setT(h12, m, true) }, optStyle(isPM)),
          done: () => this.setState({ picker: null })
        };
      }
    }

    const days = s.days.map((d, di) => {
      const isCopied = s.copied === di;
      const canPaste = s.copied !== null && s.copied !== di;
      const addMore = () => this.setDays((Dd) => {
        const sl = Dd[di].slots;
        const lastE = sl.length ? Math.max.apply(null, sl.map((y) => y.e)) : 540;
        let ns = lastE + 60;
        let ne = ns + 120;
        if (ne > 1435) { ns = 600; ne = 1200; }
        sl.push({ s: ns, e: ne });
      }, { picker: null });
      return {
        name: d.name,
        open: d.open,
        closed: !d.open,
        ariaOpen: d.open ? 'true' : 'false',
        switchAria: d.name + ' open',
        statusText: d.open ? 'Open' : 'Closed',
        statusFg: d.open ? '#003350' : '#5B6E7C',
        track: d.open ? '#003350' : '#C9D5DD',
        knob: d.open ? '19px' : '3px',
        toggle: () => this.setDays((Dd) => {
          Dd[di].open = !Dd[di].open;
          if (Dd[di].open && Dd[di].slots.length === 0) Dd[di].slots = [{ s: 600, e: 1200 }];
        }, { picker: null }),
        slots: d.slots.map((x, si) => {
          const err = slotErr(d, si);
          const isPk = (f) => !!s.picker && s.picker.d === di && s.picker.i === si && s.picker.f === f;
          const field = (f) => ({
            label: fmt(x[f]),
            aria: d.name + (f === 's' ? ' start time, ' : ' end time, ') + fmt(x[f]),
            expanded: isPk(f) ? 'true' : 'false',
            bd: isPk(f) ? '#003350' : err ? '#A81433' : '#C9D5DD',
            sh: isPk(f) ? '0 0 0 1px #003350' : err ? '0 0 0 1px #A81433' : 'none',
            toggle: () => this.setState({ picker: isPk(f) ? null : { d: di, i: si, f } })
          });
          return {
            start: field('s'),
            end: field('e'),
            err,
            hasErr: !!err,
            isLast: si === d.slots.length - 1,
            addMore,
            delAria: 'Remove ' + d.name + ' timing ' + fmt(x.s) + ' to ' + fmt(x.e),
            remove: () => this.setDays((Dd) => {
              Dd[di].slots.splice(si, 1);
              if (Dd[di].slots.length === 0) Dd[di].open = false;
            }, { picker: null })
          };
        }),
        pickOpen: !!pk && s.picker.d === di,
        pk: pk && s.picker.d === di ? pk : emptyPk,
        copy: () => this.setState({ copied: isCopied ? null : di, picker: null }),
        copyLabel: isCopied ? 'Copied' : 'Copy',
        copyAria: isCopied ? d.name + ' timings copied' : 'Copy ' + d.name + ' timings',
        copyPressed: isCopied ? 'true' : 'false',
        copyBg: isCopied ? '#DCE6EE' : '#FFFFFF',
        copyBd: isCopied ? ring : '#C9D5DD',
        paste: () => {
          if (!canPaste) return;
          const src = s.days[s.copied];
          this.setDays((Dd) => { Dd[di].open = src.open; Dd[di].slots = src.slots.map((y) => ({ s: y.s, e: y.e })); }, { picker: null });
        },
        pasteDisabled: !canPaste,
        pasteAria: canPaste ? 'Paste ' + s.days[s.copied].name + ' timings into ' + d.name : 'Paste into ' + d.name + ': copy a day first',
        pasteFg: canPaste ? '#003350' : '#B3C2CB',
        pasteBd: canPaste ? '#C9D5DD' : '#E3E9EE',
        pasteCursor: canPaste ? 'pointer' : 'not-allowed'
      };
    });

    const copyBar = s.copied === null
      ? { show: false, text: '', pasteAll: () => {}, clear: () => {} }
      : {
          show: true,
          text: s.days[s.copied].name + '’s timings copied. Paste them into any day.',
          pasteAll: () => {
            const src = s.days[s.copied];
            const from = s.copied;
            this.setDays((Dd) => Dd.forEach((x, i) => { if (i !== from) { x.open = src.open; x.slots = src.slots.map((y) => ({ s: y.s, e: y.e })); } }), { copied: null, picker: null });
            S.say('Pasted ' + src.name + '’s timings into every day.', 'ok');
          },
          clear: () => this.setState({ copied: null })
        };

    return {
      yes: true,
      allDay: s.allDay,
      notAll: !s.allDay,
      toggleAll: () => this.setState({ allDay: !s.allDay, picker: null }),
      all: {
        aria: s.allDay ? 'true' : 'false',
        track: s.allDay ? '#003350' : '#C9D5DD',
        knob: s.allDay ? '21px' : '3px',
        bg: s.allDay ? '#EEF3F7' : '#FFFFFF',
        bd: s.allDay ? ring : '#E3E9EE',
        sh: s.allDay ? '0 0 0 1px ' + ring : 'none',
        help: s.allDay ? 'On. The business is open all day, every day.' : 'Turn on if the business is open all day, every day.'
      },
      copyBar,
      days,
      ex,
      summary: s.allDay ? 'Open 24/7' : errCount > 0 ? 'Open ' + openCount + (openCount === 1 ? ' day' : ' days') : anyOpen ? 'Open ' + openDays + (openDays === 1 ? ' day' : ' days') + ' · ' + dur(weekMins) + ' a week' : 'Closed every day',
      hasErr: errCount > 0,
      noErr: errCount === 0,
      errText: 'Fix ' + errCount + (errCount === 1 ? ' timing' : ' timings') + ' to save.'
    };
  }

  render() {
    const v = this.vals();
    const close = () => this.props.onClose();
    return T.hours(Object.assign(v, {
      provider: this.props.provider,
      close,
      save: () => { if (v.noErr) this.props.onSave({ allDay: this.state.allDay, days: this.state.days }); },
      onKey: (e) => {
        if (e.key !== 'Escape') return;
        if (this.state.picker) this.setState({ picker: null });
        else close();
      },
      dialogRef: (el) => { this.dialogEl = el; }
    }));
  }
};

// ---- src/screens/orders.js
// Orders & delivery section (canvas AdminPreorder.dc.html, states AP1–AP4).
// Values live in the Edit draft (props.value); only the open picker is local.
SC.Orders = class extends Component {
  constructor(props) {
    super(props);
    this.state = { open: null };
    this.onDocClick = (e) => {
      if (!this.state.open) return;
      if (e.target.closest && e.target.closest('[aria-haspopup="listbox"], [role="listbox"]')) return;
      this.setState({ open: null });
    };
    this.onKey = (e) => { if (e.key === 'Escape' && this.state.open) this.setState({ open: null }); };
  }
  componentDidMount() {
    document.addEventListener('click', this.onDocClick);
    document.addEventListener('keydown', this.onKey);
    this.takeOpenRequest();
  }
  componentDidUpdate() { this.takeOpenRequest(); }
  componentWillUnmount() {
    document.removeEventListener('click', this.onDocClick);
    document.removeEventListener('keydown', this.onKey);
  }
  takeOpenRequest() {
    if (S.ordersOpen) {
      const open = S.ordersOpen;
      S.ordersOpen = null;
      this.setState({ open });
    }
  }

  render() {
    const p = this.props;
    const v = p.value;
    const s = Object.assign({}, v, { open: this.state.open });
    const set = (o) => {
      const rest = Object.assign({}, o);
      if ('open' in rest) { this.setState({ open: rest.open }); delete rest.open; }
      if (Object.keys(rest).length) p.onChange(rest);
    };
    const ring = '#B3C2CB';
    const tile = (on) => ({ bg: on ? '#EEF3F7' : '#FFFFFF', bd: on ? ring : '#E3E9EE', sh: on ? '0 0 0 1px ' + ring : 'none' });
    const ao = !!s.allowOrder;
    const ap = !!s.allowPre;
    let mode;
    if (ao && ap) mode = { text: 'Takes regular orders and pre-orders.', bg: '#EEF3F7', fg: '#003350', warn: false, info: true };
    else if (ao) mode = { text: 'Only takes regular orders.', bg: '#EEF3F7', fg: '#003350', warn: false, info: true };
    else if (ap) mode = { text: 'Only takes pre-orders.', bg: '#EEF3F7', fg: '#003350', warn: false, info: true };
    else mode = { text: 'Takes no orders. Tick at least one option.', bg: '#FCC8D3', fg: '#A81433', warn: true, info: false };

    const minsFor = (h) => (h > 0 ? [0] : []).concat([5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]);
    const mkSel = (key, kind, accKey) => {
      const isH = kind === 'h';
      const hk = key + 'H';
      const mk = key + 'M';
      const h = s[hk];
      const m = s[mk];
      const cur = isH ? h : m;
      const list = isH ? [0, 1, 2, 3, 4, 5, 6, 7, 8] : minsFor(h);
      const id = key + '-' + kind;
      const open = s.open === id;
      const active = s.accept === accKey;
      return {
        label: cur + (isH ? ' h' : ' min'),
        isOpen: open,
        expanded: open ? 'true' : 'false',
        fg: active ? '#003350' : '#5B6E7C',
        bd: open ? '#003350' : active ? '#C9D5DD' : '#E3E9EE',
        toggle: () => set({ open: open ? null : id, accept: accKey }),
        opts: list.map((val) => ({
          label: val + (isH ? ' h' : ' min'),
          sel: val === cur ? 'true' : 'false',
          bg: val === cur ? '#DCE6EE' : '#FFFFFF',
          bd: val === cur ? ring : '#E3E9EE',
          fw: val === cur ? '800' : '600',
          pick: () => {
            const o = { open: null };
            if (isH) {
              o[hk] = val;
              if (val === 0 && m === 0) o[mk] = 5;
            } else {
              o[mk] = val;
            }
            set(o);
          }
        }))
      };
    };
    const deadline = F.time(600 - (s.bH * 60 + s.bM));
    const exText = s.accept === 'before'
      ? 'Example: delivery starts at 10:00 AM. Orders placed before ' + deadline + ' must be accepted by ' + deadline + '. Orders placed after ' + deadline + ' must be accepted right away.'
      : 'Each order must be accepted within ' + F.dur(s.wH, s.wM) + ' of being placed, counting business hours only.';

    const errs = p.errors || {};
    const durErr = errs._dur;
    const num = (x, max) => {
      const n = parseInt(String(x).replace(/\D/g, ''), 10);
      return isNaN(n) ? 0 : Math.min(n, max);
    };
    const field = (k) => ({
      value: v[k] || '',
      onInput: (e) => p.onChange({ [k]: e.currentTarget.value }),
      bd: errs[k] ? '#A81433' : '#C9D5DD',
      err: T.fieldError(errs[k])
    });

    return T.orders({
      wrap: { pad: '0', bg: 'transparent', minH: '0' },
      ao, ap,
      noOrder: !ao,
      noPre: !ap,
      cardOrder: errs._orders ? { bg: '#FFFFFF', bd: '#A81433', sh: '0 0 0 1px #A81433' } : tile(ao),
      cardPre: errs._orders ? { bg: '#FFFFFF', bd: '#A81433', sh: '0 0 0 1px #A81433' } : tile(ap),
      mode,
      reg: {
        label: ao ? '#3E5566' : '#B3C2CB',
        req: ao ? '#A81433' : '#B3C2CB',
        fg: ao ? '#003350' : '#B3C2CB',
        bd: ao ? '#C9D5DD' : '#E3E9EE',
        fieldBg: ao ? '#FFFFFF' : '#F2F5F8',
        durHelp: ''
      },
      dur: {
        h: s.durH, m: s.durM,
        onH: (e) => p.onChange({ durH: num(e.currentTarget.value, 99) }),
        onM: (e) => p.onChange({ durM: num(e.currentTarget.value, 59) }),
        bd: durErr ? '#A81433' : ao ? '#C9D5DD' : '#E3E9EE',
        help: durErr || (ao ? 'Minimum delivery duration: 15 minutes' : 'Not needed: this provider only takes pre-orders, which use each pre-order’s delivery time.'),
        helpFg: durErr ? '#A81433' : '#5B6E7C',
        helpFw: durErr ? '600' : '400'
      },
      fld: { orderPosition: field('orderPosition'), minOrder: field('minOrder'), deliveryFee: field('deliveryFee') },
      longDur: !!s.longDur,
      repeatEsc: !!s.repeatEsc,
      imd: !!s.imd,
      toggleOrder: () => set({ allowOrder: !s.allowOrder, open: null }),
      togglePre: () => set({ allowPre: !s.allowPre, open: null }),
      toggleLong: () => set({ longDur: !s.longDur }),
      toggleRepeat: () => set({ repeatEsc: !s.repeatEsc }),
      toggleImd: () => set({ imd: !s.imd }),
      acc: { auto: s.accept === 'auto', within: s.accept === 'within', before: s.accept === 'before', notAuto: s.accept !== 'auto' },
      pickAuto: () => set({ accept: 'auto', open: null }),
      pickWithin: () => set({ accept: 'within', open: null }),
      pickBefore: () => set({ accept: 'before', open: null }),
      rAuto: tile(s.accept === 'auto'),
      rWithin: tile(s.accept === 'within'),
      rBefore: tile(s.accept === 'before'),
      sel: { wh: mkSel('w', 'h', 'within'), wm: mkSel('w', 'm', 'within'), bh: mkSel('b', 'h', 'before'), bm: mkSel('b', 'm', 'before') },
      ex: { text: exText }
    });
  }
};

// ---- src/screens/subcats.js
// Sub-categories section (canvas Subcategories.dc.html, states SC1–SC4): one list for regular orders, one for pre-orders.
// Lists live in the Edit draft (subcats, preSubcats). Each group follows its Allow toggle in Orders & delivery.
SC.Subcats = class extends Component {
  constructor(props) {
    super(props);
    this.state = { regIn: '', preIn: '', regErr: '', preErr: '' };
  }
  render() {
    const v = this.props.value;
    const s = this.state;
    const group = (key, listKey, on, kind) => {
      const list = v[listKey] || [];
      const inKey = key + 'In';
      const errKey = key + 'Err';
      const setList = (next) => this.props.onChange({ [listKey]: next });
      const add = () => {
        const n = (s[inKey] || '').trim();
        if (!n) return;
        if (list.some((x) => x.toLowerCase() === n.toLowerCase())) {
          this.setState({ [errKey]: '“' + n + '” is already a ' + kind + ' sub-category.' });
          return;
        }
        setList(list.concat([n]));
        this.setState({ [inKey]: '', [errKey]: '' });
      };
      const has = list.length > 0;
      return {
        on, off: !on,
        count: list.length,
        headBg: on ? '#FFFFFF' : '#F7F9FB',
        titleFg: on ? '#003350' : '#5B6E7C',
        iconBg: on ? '#EEF3F7' : '#F2F5F8',
        iconFg: on ? '#003350' : '#5B6E7C',
        value: s[inKey],
        inputBd: s[errKey] ? '#A81433' : '#C9D5DD',
        onInput: (e) => this.setState({ [inKey]: e.currentTarget.value, [errKey]: '' }),
        onKey: (e) => { if (e.key === 'Enter') { e.preventDefault(); add(); } },
        add,
        err: s[errKey],
        hasErr: !!s[errKey],
        showEdit: on && has,
        showReadOnly: !on && has,
        showEmpty: on && !has,
        offText: has
          ? 'Allow Pre-order is off, so these aren’t used. Turn it on under Orders & delivery to edit them.'
          : 'Allow Pre-order is off. Turn it on under Orders & delivery to add pre-order sub-categories.',
        items: list.map((n) => ({
          name: n,
          edit: 'Edit ' + n,
          remove: 'Remove ' + n,
          onEdit: () => { setList(list.filter((x) => x !== n)); this.setState({ [inKey]: n, [errKey]: '' }); },
          onRemove: () => setList(list.filter((x) => x !== n))
        }))
      };
    };
    return T.subcats({
      wrap: { pad: '0', bg: 'transparent', minH: '0' },
      reg: group('reg', 'subcats', !!v.allowOrder, 'regular-order'),
      pre: group('pre', 'preSubcats', !!v.allowPre, 'pre-order')
    });
  }
};

// ---- src/screens/view.js
// Service Provider · View (canvas SP-View.dc.html). Read-only; shows S.saved.
SC.View = class extends Component {
  render() {
    const saved = S.saved;
    const p = F.view(saved);
    const paused = saved.status === 'paused';
    const pauseIcon = html`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M10 15V9"></path><path d="M14 15V9"></path></svg>`;
    const playIcon = html`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="m10 8 6 4-6 4z"></path></svg>`;
    return T.view({
      p,
      subcats: saved.subcats,
      regCount: saved.subcats.length,
      pre: saved.preSubcats || [],
      preCount: (saved.preSubcats || []).length,
      hasPre: (saved.preSubcats || []).length > 0,
      noPre: !(saved.preSubcats || []).length,
      photo: saved.photo,
      qr: saved.qr,
      hoursLines: F.hoursLines(saved.hours),
      chips: html`${p.allowOrder ? T.tickChip('Regular orders') : null}${p.allowPre ? T.tickChip('Pre-orders') : null}`,
      status: {
        dot: paused ? '#5B6E7C' : '#779100',
        label: paused ? 'Paused' : 'Active',
        btn: paused ? html`${playIcon}Resume` : html`${pauseIcon}Pause`
      },
      togglePause: () => {
        saved.status = paused ? 'active' : 'paused';
        S.say(paused ? (saved.businessName + ' is active again.') : (saved.businessName + ' is paused.'), 'ok');
      },
      viewQr: () => {
        if (saved.qr) S.update({ lightbox: saved.qr });
        else S.say('No QR image is saved in this prototype. Add one in Edit, under Payments.');
      },
      viewTnc: () => S.say('File previews aren’t available in this prototype.')
    });
  }
};

// ---- src/app.js
// App shell: hash routes (#view, #edit, #hours), in-page links, toasts and the Prototype panel.
(function () {
  const ROUTES = ['view', 'edit', 'hours'];
  const reduced = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fromHash = () => {
    const h = location.hash.slice(1);
    return ROUTES.indexOf(h) >= 0 ? h : 'view';
  };

  S.hoursOpenId = 0;

  function go(route) {
    const prev = S.route;
    if (route === 'view') { S.draft = null; S.errors = {}; }
    if (route === 'edit' || route === 'hours') S.ensureDraft();
    if (route === 'hours' && prev !== 'hours') S.hoursOpenId++;
    if (route !== 'hours') S.hoursInit = null;
    S.route = route;
    document.documentElement.style.overflow = route === 'hours' ? 'hidden' : '';
    S.render();
    const keep = (prev === 'edit' && route === 'hours') || (prev === 'hours' && route === 'edit');
    const target = S.pendingScroll;
    S.pendingScroll = null;
    if (target) {
      requestAnimationFrame(() => {
        const el = document.getElementById(target);
        if (el) el.scrollIntoView({ block: 'start' });
      });
    } else if (!keep && prev !== route) {
      window.scrollTo(0, 0);
    }
  }
  const navigate = (route) => {
    if (fromHash() === route && location.hash) go(route);
    else location.hash = route;
  };
  window.addEventListener('hashchange', () => go(fromHash()));

  // Links and buttons the screens leave to the shell.
  document.addEventListener('click', (e) => {
    const t = e.target;
    if (!t.closest) return;
    if (t.closest('[data-noop="list"]')) { S.say('This list’s options aren’t in the prototype.'); return; }
    const about = t.closest('button[aria-label^="About "]');
    if (about) { S.say('There’s no help text for ' + about.getAttribute('aria-label').slice(6) + ' yet.'); return; }
    const a = t.closest('a[href^="#"]');
    if (!a) return;
    const h = a.getAttribute('href').slice(1);
    if (ROUTES.indexOf(h) >= 0) {
      if (fromHash() === h) { e.preventDefault(); go(h); }
      return;
    }
    e.preventDefault();
    if (h === 'providers') { S.say('The Service Providers list isn’t part of this prototype.'); return; }
    if (h === '') { S.say('Only Service Providers is part of this prototype.'); return; }
    const el = document.getElementById(h);
    if (el) el.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (S.lightbox) S.update({ lightbox: null });
    else if (S.proto) S.update({ proto: false });
  });

  // ---- Prototype panel actions ----
  const applyOrders = (st) => {
    const d = S.ensureDraft();
    Object.assign(d, st.set);
    S.errors = {};
    S.ordersOpen = st.open || null;
    S.proto = false;
    S.pendingScroll = 'orders';
    navigate('edit');
  };
  const applySubcats = () => {
    const d = S.ensureDraft();
    d.preSubcats = D.EXAMPLE_PRE_SUBCATS.slice();
    S.errors = {};
    S.proto = false;
    S.pendingScroll = 'subcategories';
    navigate('edit');
  };
  const applyViewPre = () => {
    S.saved.preSubcats = D.EXAMPLE_PRE_SUBCATS.slice();
    S.draft = null;
    S.proto = false;
    navigate('view');
  };
  const applyHours = (st) => {
    S.ensureDraft();
    S.hoursInit = { hours: st.hours(), picker: st.picker || null };
    S.proto = false;
    if (S.route === 'hours') { S.hoursOpenId++; S.render(); } else navigate('hours');
  };
  const reset = () => {
    S.saved = clone(D.PROVIDER);
    S.draft = null;
    S.errors = {};
    S.proto = false;
    navigate('view');
    S.say('Prototype reset to the starting data.', 'ok');
  };

  // ---- Pieces ----
  const ICON_SLIDERS = html`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="21" x2="14" y1="4" y2="4"></line><line x1="10" x2="3" y1="4" y2="4"></line><line x1="21" x2="12" y1="12" y2="12"></line><line x1="8" x2="3" y1="12" y2="12"></line><line x1="21" x2="16" y1="20" y2="20"></line><line x1="12" x2="3" y1="20" y2="20"></line><line x1="14" x2="14" y1="2" y2="6"></line><line x1="8" x2="8" y1="10" y2="14"></line><line x1="16" x2="16" y1="18" y2="22"></line></svg>`;
  const ICON_X = html`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>`;

  const row = (code, label, onClick, current) => html`<button type="button" class=${'proto-row' + (current ? ' is-current' : '')} aria-current=${current ? 'true' : null} onClick=${onClick}><span class="proto-code">${code}</span><span>${label}</span></button>`;

  function Panel() {
    const r = S.route;
    return html`<div class="proto-panel" role="dialog" aria-label="Prototype controls">
      <div class="proto-head">
        <div><strong>Prototype</strong><span>Jump to a screen or a canvas state.</span></div>
        <button type="button" class="proto-close" aria-label="Close prototype controls" onClick=${() => S.update({ proto: false })}>${ICON_X}</button>
      </div>
      <div class="proto-group">
        <h3>Screens</h3>
        ${row('SP1', 'Service Provider · View', () => { S.update({ proto: false }); navigate('view'); }, r === 'view')}
        ${row('SP2', 'Service Provider · Edit', () => { S.update({ proto: false }); navigate('edit'); }, r === 'edit')}
        ${row('BH', 'Set Business Hours', () => { S.update({ proto: false }); navigate('hours'); }, r === 'hours')}
      </div>
      <div class="proto-group">
        <h3>Orders & delivery</h3>
        <p>Opens Edit with this state. Nothing is saved until you press Save.</p>
        ${D.ORDER_STATES.map((st) => row(st.id.toUpperCase(), st.label, () => applyOrders(st)))}
      </div>
      <div class="proto-group">
        <h3>Sub-categories</h3>
        <p>Fills the pre-order list with example names copied from the regular list. Turn Allow Order or Allow Pre-order off in Edit to see SC3 and SC4.</p>
        ${row('SC2', 'Edit with the pre-order list filled', applySubcats)}
        ${row('SP1b', 'View with pre-order sub-categories', applyViewPre)}
      </div>
      <div class="proto-group">
        <h3>Business hours</h3>
        <p>Opens Set Business Hours with this example.</p>
        ${D.HOURS_STATES.map((st) => row(st.id.toUpperCase(), st.label, () => applyHours(st)))}
      </div>
      <button type="button" class="proto-reset" onClick=${reset}>Start over</button>
    </div>`;
  }

  class App extends Component {
    render() {
      const r = S.route;
      const d = S.draft;
      const withinMins = d && d.allowPre && d.accept === 'within' ? d.wH * 60 + d.wM : 120;
      return html`
        ${r === 'view' ? html`<${SC.View} />` : html`<${SC.Edit} />`}
        ${r === 'hours' ? html`<${SC.Hours}
          key=${'hours-' + S.hoursOpenId}
          init=${S.hoursInit ? S.hoursInit.hours : d.hours}
          picker=${S.hoursInit ? S.hoursInit.picker : null}
          withinMins=${withinMins || 120}
          provider=${S.saved.businessName}
          onClose=${() => navigate('edit')}
          onSave=${(hours) => { S.setDraft({ hours }); navigate('edit'); S.say('Business hours updated. Save the form to keep them.', 'ok'); }} />` : null}
        ${S.lightbox ? html`<div class="lightbox" role="dialog" aria-modal="true" aria-label="UPI QR code" onClick=${() => S.update({ lightbox: null })}><img src=${S.lightbox} alt="UPI QR code" /><button type="button" aria-label="Close" onClick=${() => S.update({ lightbox: null })}>${ICON_X}</button></div>` : null}
        <div class="toast-wrap" aria-live="polite">${S.toast ? html`<div key=${S.toast.id} class=${'toast is-' + S.toast.kind}>${S.toast.text}</div>` : null}</div>
        ${S.proto ? html`<${Panel} />` : null}
        <button type="button" class="proto-fab" aria-expanded=${S.proto ? 'true' : 'false'} onClick=${() => S.update({ proto: !S.proto })}>${ICON_SLIDERS}<span>Prototype</span></button>
      `;
    }
  }

  const root = document.getElementById('app');
  S.render = () => render(html`<${App} />`, root);
  go(fromHash());
})();
