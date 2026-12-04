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
