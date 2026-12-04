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
