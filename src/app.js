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
