// Sample service provider for the prototype. The contact details are made up.
// Allow Pre-order and Order Acceptance are new fields; their starting values are the canvas demo state.
const D = {};

D.DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

D.everyDay = (s, e) => D.DAYS.map((name) => ({ name, open: true, slots: [{ s, e }] }));

D.PROVIDER = {
  status: 'active',
  // Profile
  namePrefix: 'Mrs', nameSuffix: '', firstName: 'Shraddha', lastName: 'Bakery', countryCode: 'IN (+91)',
  phone: '9876543210', email: '', title: 'Bakery', language: 'English',
  // Business
  businessName: 'Shraddha Bakery', businessType: 'Products & Services', serviceCategory: 'Property',
  productCategory: 'Miscellaneous', specialBadge: '', social: '', priceStart: '', priceEnd: '', description: 'Bakery',
  photo: 'img/829ea234103049568d5ef68e2f22c27e.jpg',
  subcats: ['Breads', 'Burgers (Photo)', 'Chocolates&Confectionery', 'Cheesecakes (Photo)', 'Classic Range Cakes', 'Club Sandwiches',
    'Cold Coffee', 'Cold Coffee (Photo)', 'Egg Specials', 'Gelato', 'Hot Coffee', 'Iced Teas', 'Luxury Range Cakes', 'Milkshakes',
    'Milkshakes (Photo)', 'Muffins', 'Pancakes & French Toasts', 'Pasta', 'Pastries', 'Pizza', 'Salads', 'Savouries', 'Short Eats',
    'Signature Cakes (Photo)', 'Sodas', 'Student Special', 'Tea & Hot Chocolate', 'Tea Cakes', 'Cookies'],
  preSubcats: [],   // pre-order sub-categories are a new, separate list; none exist yet
  // Location
  address: 'Siruseri', lat: '75', lng: '74', locationUrl: 'https://maps.google.com/?q=Siruseri',
  hours: { allDay: false, days: D.everyDay(600, 1200) },
  premises: true, home: false, resides: 'no',
  // Referral
  referredBy: 'Sample Resident | Block A | 101', referAnon: false, referAvailed: false,
  // Orders & delivery
  allowOrder: true, allowPre: true, durH: 27, durM: 10, longDur: true, repeatEsc: false,
  accept: 'before', wH: 1, wM: 0, bH: 1, bM: 0,
  orderPosition: '#3', minOrder: '', deliveryFee: '', imd: true,
  // Payments
  upi: 'SAMPLE.VENDOR@UPI', qr: null, prepay: false,
  // More settings
  masking: false, hiddenPrice: false, specialTnc: false, foodType: false,
  // Escalation phones
  esc1Phone: '', esc1Name: '', esc2Phone: '', esc2Name: '', esc3Phone: '', esc3Name: '',
  // Documents
  tnc: '20261130_061232_Shraddha_Bakery_Shraddha Bakery_TNC.pdf', approval: '',
  // Private notes
  notes: 'Sample private note for the prototype.'
};

// Required fields (marked * on the form) and the message shown when one is empty.
D.REQUIRED = [
  ['firstName', 'Enter a first name.'], ['lastName', 'Enter a last name.'], ['phone', 'Enter a phone number.'],
  ['title', 'Enter a title.'], ['businessName', 'Enter a business name.'], ['description', 'Enter a description.'],
  ['address', 'Enter an address.'], ['lat', 'Enter a latitude.'], ['lng', 'Enter a longitude.'],
  ['locationUrl', 'Enter a location URL.'], ['orderPosition', 'Enter an order position.']
];

// Prototype shortcuts: the canvas states AP1–AP4 and the business-hours examples.
D.ORDER_STATES = [
  { id: 'ap1', label: 'Both allowed, accept 1 h before delivery start', set: { allowOrder: true, allowPre: true, accept: 'before', bH: 1, bM: 0 } },
  { id: 'ap2', label: 'Pre-order only, auto accept', set: { allowOrder: false, allowPre: true, accept: 'auto' } },
  { id: 'ap3', label: 'Regular orders only', set: { allowOrder: true, allowPre: false } },
  { id: 'ap4', label: 'Accept within 2 h 30 min, minutes picker open', set: { allowOrder: true, allowPre: true, accept: 'within', wH: 2, wM: 30 }, open: 'w-m' }
];
// Example pre-order sub-categories (canvas SC2 and SP1b): three names copied from the regular list, not real data.
D.EXAMPLE_PRE_SUBCATS = ['Classic Range Cakes', 'Luxury Range Cakes', 'Signature Cakes (Photo)'];
D.HOURS_STATES = [
  { id: 'bh1', label: 'Every day 10:00 AM to 08:00 PM', hours: () => ({ allDay: false, days: D.everyDay(600, 1200) }) },
  { id: 'bh2', label: 'Sunday closed, Saturday two timings', hours: () => {
    const days = D.everyDay(600, 1200);
    days[0].open = false;
    days[6].slots = [{ s: 600, e: 780 }, { s: 960, e: 1260 }];
    return { allDay: false, days };
  } },
  { id: 'bh3', label: 'Timing errors block Save', hours: () => {
    const days = D.everyDay(600, 1200);
    days[3].slots = [{ s: 600, e: 540 }];
    days[5].slots = [{ s: 600, e: 1200 }, { s: 1080, e: 1320 }];
    return { allDay: false, days };
  } },
  { id: 'bh4', label: 'Available 24/7', hours: () => ({ allDay: true, days: D.everyDay(600, 1200) }) },
  { id: 'bh5', label: 'Time picker open', hours: () => ({ allDay: false, days: D.everyDay(600, 1200) }), picker: { d: 1, i: 0, f: 'e' } }
];
