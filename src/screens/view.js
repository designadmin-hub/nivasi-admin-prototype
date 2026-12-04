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
