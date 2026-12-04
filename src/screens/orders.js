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
