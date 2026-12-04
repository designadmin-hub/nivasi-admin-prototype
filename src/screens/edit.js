// Service Provider · Edit (canvas SP-Edit.dc.html). Works on S.draft; Save validates and copies it to S.saved.
const EDIT_SECTIONS = ['profile', 'business', 'location', 'referral', 'orders', 'subcategories', 'payments', 'settings', 'escalation', 'documents', 'notes'];
const TEXT_FIELDS = ['nameSuffix', 'firstName', 'lastName', 'phone', 'email', 'title', 'businessName', 'social', 'priceStart', 'priceEnd',
  'description', 'address', 'lat', 'lng', 'locationUrl', 'upi', 'esc1Phone', 'esc1Name', 'esc2Phone', 'esc2Name', 'esc3Phone', 'esc3Name', 'notes'];
const CHECK_FIELDS = ['premises', 'home', 'referAnon', 'referAvailed', 'masking', 'hiddenPrice', 'specialTnc', 'foodType', 'prepay'];
const TAB_STYLE = 'display: inline-flex; align-items: center; gap: 6px; height: 36px; padding: 0 12px; border-radius: 10px; font-size: 13.5px; text-decoration: none; white-space: nowrap; ';

SC.Edit = class extends Component {
  constructor(props) {
    super(props);
    this.state = { active: 'profile' };
    this.inputs = {};
    this.onScroll = () => {
      let active = EDIT_SECTIONS[0];
      for (const id of EDIT_SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) active = id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) active = EDIT_SECTIONS[EDIT_SECTIONS.length - 1];
      if (active !== this.state.active) this.setState({ active });
    };
  }
  componentDidMount() {
    window.addEventListener('scroll', this.onScroll, { passive: true });
    this.onScroll();
  }
  componentWillUnmount() { window.removeEventListener('scroll', this.onScroll); }

  render() {
    const d = S.ensureDraft();
    const errs = S.errors;
    const set = (patch) => S.setDraft(patch);

    const f = {};
    TEXT_FIELDS.forEach((k) => {
      f[k] = {
        value: d[k] || '',
        onInput: (e) => set({ [k]: e.currentTarget.value }),
        bd: errs[k] ? '#A81433' : '#C9D5DD',
        err: T.fieldError(errs[k])
      };
    });
    const c = {};
    CHECK_FIELDS.forEach((k) => { c[k] = { on: !!d[k], toggle: () => set({ [k]: !d[k] }) }; });
    c.residesYes = { on: d.resides === 'yes', toggle: () => set({ resides: 'yes' }) };
    c.residesNo = { on: d.resides !== 'yes', toggle: () => set({ resides: 'no' }) };

    const nav = {};
    EDIT_SECTIONS.forEach((id) => {
      nav[id] = TAB_STYLE + (id === this.state.active ? 'background: #DCE6EE; color: #003350; font-weight: 800' : 'color: #3E5566; font-weight: 700');
    });

    const pick = (key) => () => { if (this.inputs[key]) this.inputs[key].click(); };
    const fileInput = (key, accept, onFile) => html`<input type="file" accept=${accept} hidden ref=${(el) => { this.inputs[key] = el; }} onChange=${(e) => {
      const file = e.currentTarget.files && e.currentTarget.files[0];
      e.currentTarget.value = '';
      if (!file) return;
      if (file.size > 5 * 1024 * 1024) { S.say('That file is over 5MB. Choose a smaller one.', 'error'); return; }
      onFile(file);
    }} />`;

    return T.edit({
      yes: true,
      f, c, nav,
      name: S.saved.businessName || 'Service provider',
      title: 'Edit ' + (S.saved.businessName || 'service provider'),
      save: () => S.save(),
      hoursLines: F.hoursLines(d.hours),
      photo: d.photo,
      pickPhoto: pick('photo'),
      qr: d.qr,
      pickQr: pick('qr'),
      tnc: d.tnc,
      viewTnc: () => S.say('File previews aren’t available in this prototype.'),
      deleteTnc: () => set({ tnc: '' }),
      approval: d.approval,
      pickApproval: pick('approval'),
      deleteApproval: () => set({ approval: '' }),
      subcats: [],
      imports: {
        AdminPreorder: html`<${SC.Orders} value=${d} errors=${errs} onChange=${set} />`,
        Subcategories: html`<${SC.Subcats} value=${d} onChange=${set} />`
      },
      files: html`${fileInput('photo', 'image/*', (file) => set({ photo: URL.createObjectURL(file) }))}${fileInput('qr', 'image/*', (file) => set({ qr: URL.createObjectURL(file) }))}${fileInput('approval', 'application/pdf,.pdf', (file) => set({ approval: file.name }))}`
    });
  }
};
