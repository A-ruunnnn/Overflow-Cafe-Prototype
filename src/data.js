export const PRODUCTS = [
  {
    id: 'c1',
    name: 'Espresso',
    price: 90,
    category: 'Coffee',
    description: 'Rich double-shot extraction with velvety hazelnut-hued crema.',
  },
  {
    id: 'c2',
    name: 'Americano',
    price: 110,
    category: 'Coffee',
    description: 'Bold espresso lengthened with purified hot or chilled water.',
  },
  {
    id: 'c3',
    name: 'Café Latte',
    price: 140,
    category: 'Coffee',
    description: 'Silky microfoam folded over smooth house-roasted espresso.',
  },
  {
    id: 'c4',
    name: 'Cappuccino',
    price: 135,
    category: 'Coffee',
    description: 'Equal parts rich espresso, steamed milk, and airy milk foam.',
  },
  {
    id: 'c5',
    name: 'Caramel Macchiato',
    price: 155,
    category: 'Coffee',
    description: 'Caramel syrup layered with cold milk, espresso, and drizzle.',
  },
  {
    id: 'c6',
    name: 'Mocha',
    price: 150,
    category: 'Coffee',
    description: 'Dark cocoa, espresso, steamed milk, and whipped cream.',
  },
  {
    id: 'p1',
    name: 'Croissant',
    price: 85,
    category: 'Pastries',
    description: 'Flaky French-butter laminated pastry baked golden every morning.',
  },
  {
    id: 'p2',
    name: 'Blueberry Muffin',
    price: 95,
    category: 'Pastries',
    description: 'Tender vanilla crumb studded with wild blueberries and sugar crust.',
  },
  {
    id: 'p3',
    name: 'Chocolate Chip Cookie',
    price: 65,
    category: 'Pastries',
    description: 'Crisp-edged brown-butter cookie loaded with dark chocolate chunks.',
  },
];

export const SIZE_UPCHARGE = { S: 0, M: 15, L: 30 };

export const PAYMENT_METHODS = [
  { id: 'cash', label: 'Cash' },
  { id: 'debit', label: 'Debit Card' },
  { id: 'ewallet', label: 'E-Wallet' },
];

export function defaultOptionsFor(product) {
  if (product.category === 'Coffee') {
    return { mood: 'Hot', size: 'S', sugar: '50%', ice: '50%' };
  }
  return { serving: 'Warmed', prep: 'Whole' };
}

export function unitPriceFor(product, options) {
  const base = Number(product.price) || 0;
  if (product.category === 'Coffee' && options?.size) {
    return base + (SIZE_UPCHARGE[options.size] || 0);
  }
  return base;
}

export function makeLineKey(product, options) {
  if (product.category === 'Coffee') {
    const mood = options?.mood || 'Hot';
    const size = options?.size || 'S';
    const sugar = options?.sugar || '50%';
    const ice = mood === 'Iced' ? (options?.ice || '50%') : 'none';
    return `${product.id}__${mood}__${size}__${sugar}__${ice}`;
  }
  const serving = options?.serving || 'Warmed';
  const prep = options?.prep || 'Whole';
  return `${product.id}__${serving}__${prep}`;
}

export function formatOptionsSummary(item) {
  const opts = item.options;
  if (!opts) return '';
  if (item.category === 'Coffee') {
    const parts = [opts.mood, opts.size, `${opts.sugar} Sugar`];
    if (opts.mood === 'Iced') {
      parts.push(`${opts.ice} Ice`);
    }
    return parts.join(' · ');
  }
  return [opts.serving, opts.prep].filter(Boolean).join(' · ');
}

export const peso = (n) =>
  '₱' + Number(n).toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export const load = (key, fallback) => {
  try {
    const v = localStorage.getItem(key);
    return v ? JSON.parse(v) : fallback;
  } catch {
    return fallback;
  }
};

export const save = (key, val) => {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch {}
};

export const pad = (n) => String(n).padStart(4, '0');

export function totals(items, discount) {
  const qty = items.reduce((s, i) => s + i.qty, 0);
  const subtotal = items.reduce((s, i) => s + i.qty * i.price, 0);
  const v = Math.max(0, Number(discount.value) || 0);
  const disc =
    discount.type === 'percent' ? (subtotal * Math.min(v, 100)) / 100 : Math.min(v, subtotal);
  return { qty, subtotal, disc, total: subtotal - disc };
}
