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
