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
