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
