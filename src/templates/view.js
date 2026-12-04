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
