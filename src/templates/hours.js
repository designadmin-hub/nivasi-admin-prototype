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
