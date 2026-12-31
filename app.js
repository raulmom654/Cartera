(() => {
  'use strict';

  const STORAGE_KEY = 'cartera_finance_v1';
  const THEME_KEY = 'cartera_theme_v1';

  /* ---------- Monoline SVG Icons ---------- */
  const ICONS = {
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6.5h-5V21H4a1 1 0 0 1-1-1z"/>',
    card: '<rect x="2" y="5" width="20" height="14" rx="2.5"/><path d="M2 10h20"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    tag: '<path d="M20.59 13.41 13.42 20.58a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82Z"/><circle cx="7" cy="7" r="1.2"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    close: '<path d="M18 6 6 18M6 6l12 12"/>',
    chevLeft: '<path d="m15 18-6-6 6-6"/>',
    chevRight: '<path d="m9 18 6-6-6-6"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
    moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    note: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
    transfer: '<path d="m17 3 4 4-4 4"/><path d="M3 7h18"/><path d="m7 21-4-4 4-4"/><path d="M21 17H3"/>',
    briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>',
    laptop: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M2 20h20"/>',
    trendUp: '<path d="m3 17 6-6 4 4 8-8"/><path d="M14 7h7v7"/>',
    gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5"/>',
    wallet: '<path d="M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-2"/><path d="M15 11h7v4h-7a2 2 0 0 1 0-4Z"/>',
    coins: '<circle cx="8" cy="8" r="5"/><path d="M18.09 10.37A5 5 0 1 1 10.34 18"/>',
    cart: '<circle cx="9" cy="20" r="1.3"/><circle cx="18" cy="20" r="1.3"/><path d="M2 3h3l2.4 11.5a2 2 0 0 0 2 1.5h8.2a2 2 0 0 0 2-1.5L21 7H6"/>',
    utensils: '<path d="M4 3v7a3 3 0 0 0 3 3v8M7 3v7M10 3v7a3 3 0 0 1-3 3M18 3v18M18 3a4 4 0 0 1 0 8"/>',
    car: '<path d="M5 17H3v-5l2-5h14l2 5v5h-2"/><circle cx="7.5" cy="17.5" r="1.8"/><circle cx="16.5" cy="17.5" r="1.8"/>',
    house: '<path d="M3 11 12 3l9 8"/><path d="M5 10v10h14V10"/>',
    zap: '<path d="M13 2 3 14h8l-1 8 10-12h-8l1-8z"/>',
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    tv: '<rect x="2" y="7" width="20" height="13" rx="2"/><path d="m17 2-5 5-5-5"/>',
    bag: '<path d="M6 7h12l1 13H5L6 7z"/><path d="M9 7a3 3 0 0 1 6 0"/>',
    coffee: '<path d="M17 8h1a4 4 0 1 1 0 8h-1M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8z"/>',
    plane: '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
    book: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',
    phone: '<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5M12 15V3"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5M12 3v12"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    install: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="m9 11 3 3 3-3M12 8v6"/>'
  };

  const PICKABLE_ICONS = [
    'briefcase', 'laptop', 'trendUp', 'gift', 'wallet', 'coins',
    'cart', 'utensils', 'car', 'house', 'zap', 'heart',
    'tv', 'bag', 'coffee', 'plane', 'book', 'phone', 'card', 'tag'
  ];

  const CARD_COLORS = [
    { name: 'Forest Teal', value: 'linear-gradient(135deg, #0F514E 0%, #093533 100%)', solid: '#0F514E' },
    { name: 'Midnight Slate', value: 'linear-gradient(135deg, #24303C 0%, #121820 100%)', solid: '#24303C' },
    { name: 'Ocean Navy', value: 'linear-gradient(135deg, #1E3A5F 0%, #0F2038 100%)', solid: '#1E3A5F' },
    { name: 'Deep Burgundy', value: 'linear-gradient(135deg, #6B1F33 0%, #3E101D 100%)', solid: '#6B1F33' },
    { name: 'Warm Bronze', value: 'linear-gradient(135deg, #8B5E2E 0%, #56391A 100%)', solid: '#8B5E2E' },
    { name: 'Moss Green', value: 'linear-gradient(135deg, #2D5A3D 0%, #193624 100%)', solid: '#2D5A3D' },
    { name: 'Graphite', value: 'linear-gradient(135deg, #3A3D3B 0%, #1C1E1D 100%)', solid: '#3A3D3B' }
  ];

  const CAT_COLORS = [
    '#0F766E', '#1D6B5E', '#2563EB', '#0369A1', '#B45309',
    '#BE123C', '#9F1239', '#4D7C0F', '#475569', '#A16207'
  ];

  function svg(name, size = 18) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.tag}</svg>`;
  }

  function uid(prefix = 'id') {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  }

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function round2(n) {
    return Math.round((Number(n) + Number.EPSILON) * 100) / 100;
  }

  function fmtMXN(amount, opts = {}) {
    const num = Number(amount) || 0;
    const formatted = Math.abs(num).toLocaleString('en-US', {
      minimumFractionDigits: opts.compact ? 0 : 2,
      maximumFractionDigits: opts.compact ? 0 : 2
    });
    const prefix = opts.sign ? (num > 0 ? '+' : num < 0 ? '−' : '') : (num < 0 ? '−' : '');
    return `${prefix}$${formatted}`;
  }

  function isoToday() {
    const d = new Date();
    return toISO(d);
  }

  function toISO(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function daysInMonth(year, monthIdx) {
    return new Date(year, monthIdx + 1, 0).getDate();
  }

  function getNextOccurrence(dayOfMonth) {
    if (!dayOfMonth || dayOfMonth < 1) return null;
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    let year = today.getFullYear();
    let month = today.getMonth();
    const clampedThis = Math.min(dayOfMonth, daysInMonth(year, month));
    let candidate = new Date(year, month, clampedThis);
    if (candidate < today) {
      month += 1;
      if (month > 11) {
        month = 0;
        year += 1;
      }
      candidate = new Date(year, month, Math.min(dayOfMonth, daysInMonth(year, month)));
    }
    const diffMs = candidate - today;
    const daysLeft = Math.round(diffMs / 86400000);
    const label = candidate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    let countdown = `In ${daysLeft} days`;
    let urgency = 'ok';
    if (daysLeft === 0) {
      countdown = 'Today';
      urgency = 'danger';
    } else if (daysLeft === 1) {
      countdown = 'Tomorrow';
      urgency = 'danger';
    } else if (daysLeft <= 5) {
      urgency = 'warn';
    }
    return { date: candidate, label, daysLeft, countdown, urgency };
  }

  function formatDateHeading(iso) {
    const [y, m, d] = iso.split('-').map(Number);
    const date = new Date(y, m - 1, d);
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const diff = Math.round((today - date) / 86400000);
    if (diff === 0) return 'Today';
    if (diff === 1) return 'Yesterday';
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: date.getFullYear() !== today.getFullYear() ? 'numeric' : undefined });
  }

  /* ---------- Default Data ---------- */
  function defaultCategories() {
    return [
      { id: 'cat_inc_salary', name: 'Salary', type: 'income', icon: 'briefcase', color: '#0F766E' },
      { id: 'cat_inc_freelance', name: 'Freelance', type: 'income', icon: 'laptop', color: '#0369A1' },
      { id: 'cat_inc_invest', name: 'Investments', type: 'income', icon: 'trendUp', color: '#1D6B5E' },
      { id: 'cat_inc_bonus', name: 'Bonus & Gifts', type: 'income', icon: 'gift', color: '#B45309' },
      { id: 'cat_inc_other', name: 'Other Income', type: 'income', icon: 'coins', color: '#475569' },

      { id: 'cat_exp_groceries', name: 'Groceries', type: 'expense', icon: 'cart', color: '#0F766E' },
      { id: 'cat_exp_dining', name: 'Dining', type: 'expense', icon: 'utensils', color: '#BE123C' },
      { id: 'cat_exp_transport', name: 'Transport', type: 'expense', icon: 'car', color: '#2563EB' },
      { id: 'cat_exp_housing', name: 'Housing', type: 'expense', icon: 'house', color: '#475569' },
      { id: 'cat_exp_utilities', name: 'Utilities', type: 'expense', icon: 'zap', color: '#B45309' },
      { id: 'cat_exp_subs', name: 'Subscriptions', type: 'expense', icon: 'tv', color: '#0369A1' },
      { id: 'cat_exp_health', name: 'Health', type: 'expense', icon: 'heart', color: '#9F1239' },
      { id: 'cat_exp_shopping', name: 'Shopping', type: 'expense', icon: 'bag', color: '#A16207' },
      { id: 'cat_exp_other', name: 'Other', type: 'expense', icon: 'tag', color: '#64748B' }
    ];
  }

  function makeDateInCurrentMonth(dayOffset) {
    const now = new Date();
    const d = new Date(now.getFullYear(), now.getMonth(), Math.max(1, Math.min(daysInMonth(now.getFullYear(), now.getMonth()), now.getDate() - dayOffset)));
    return toISO(d);
  }

  function createSampleState() {
    const now = new Date();
    const dueSoonDay = ((now.getDate() + 2) % 28) + 1;
    const cutSoonDay = ((now.getDate() + 14) % 28) + 1;
    const dueLaterDay = ((now.getDate() + 11) % 28) + 1;
    const cutLaterDay = ((now.getDate() + 23) % 28) + 1;

    return {
      isDemo: true,
      categories: defaultCategories(),
      cards: [
        {
          id: 'acc_cash',
          name: 'Cash Wallet',
          type: 'cash',
          last4: '',
          balance: 1850.00,
          limit: 0,
          cutoffDay: null,
          dueDay: null,
          colorIdx: 5,
          note: 'Bills and coins on hand',
          system: true
        },
        {
          id: 'card_bbva_deb',
          name: 'BBVA Nómina',
          type: 'debit',
          last4: '4821',
          balance: 24650.00,
          limit: 0,
          cutoffDay: null,
          dueDay: 15,
          colorIdx: 2,
          note: 'Main payroll debit account'
        },
        {
          id: 'card_nu_cred',
          name: 'Nu Crédito',
          type: 'credit',
          last4: '9042',
          balance: 4820.50,
          limit: 20000,
          cutoffDay: cutSoonDay,
          dueDay: dueSoonDay,
          colorIdx: 0,
          note: 'Zero annual fee · everyday purchases'
        },
        {
          id: 'card_citibanamex',
          name: 'Banamex Oro',
          type: 'credit',
          last4: '3317',
          balance: 9340.00,
          limit: 35000,
          cutoffDay: cutLaterDay,
          dueDay: dueLaterDay,
          colorIdx: 4,
          note: 'Auto-pay minimum off · pay in full monthly'
        }
      ],
      transactions: [
        {
          id: 'tx_1',
          type: 'income',
          amount: 28500.00,
          date: makeDateInCurrentMonth(14),
          categoryId: 'cat_inc_salary',
          accountId: 'card_bbva_deb',
          note: 'December payroll deposit (net after tax)'
        },
        {
          id: 'tx_2',
          type: 'income',
          amount: 7200.00,
          date: makeDateInCurrentMonth(8),
          categoryId: 'cat_inc_freelance',
          accountId: 'card_bbva_deb',
          note: 'Logo & landing page — Invoice #108'
        },
        {
          id: 'tx_3',
          type: 'income',
          amount: 940.00,
          date: makeDateInCurrentMonth(4),
          categoryId: 'cat_inc_invest',
          accountId: 'card_bbva_deb',
          note: 'CETES 28-day yield payout'
        },
        {
          id: 'tx_4',
          type: 'expense',
          amount: 8200.00,
          date: makeDateInCurrentMonth(12),
          categoryId: 'cat_exp_housing',
          accountId: 'card_bbva_deb',
          note: 'Monthly apartment rent + maintenance'
        },
        {
          id: 'tx_5',
          type: 'expense',
          amount: 1640.50,
          date: makeDateInCurrentMonth(6),
          categoryId: 'cat_exp_groceries',
          accountId: 'card_nu_cred',
          note: 'Weekly groceries at Chedraui Selecto'
        },
        {
          id: 'tx_6',
          type: 'expense',
          amount: 580.00,
          date: makeDateInCurrentMonth(3),
          categoryId: 'cat_exp_dining',
          accountId: 'card_nu_cred',
          note: 'Dinner tacos with Diego & Ana'
        },
        {
          id: 'tx_7',
          type: 'expense',
          amount: 399.00,
          date: makeDateInCurrentMonth(2),
          categoryId: 'cat_exp_subs',
          accountId: 'card_citibanamex',
          note: 'Internet + streaming bundle'
        },
        {
          id: 'tx_8',
          type: 'expense',
          amount: 420.00,
          date: makeDateInCurrentMonth(1),
          categoryId: 'cat_exp_transport',
          accountId: 'acc_cash',
          note: 'Uber airport ride & parking tip'
        },
        {
          id: 'tx_9',
          type: 'transfer',
          amount: 2500.00,
          date: makeDateInCurrentMonth(5),
          fromAccountId: 'card_bbva_deb',
          toCardId: 'card_citibanamex',
          note: 'Partial payment before cut-off date'
        }
      ]
    };
  }

  function createEmptyState() {
    return {
      isDemo: false,
      categories: defaultCategories(),
      cards: [
        {
          id: 'acc_cash',
          name: 'Cash Wallet',
          type: 'cash',
          last4: '',
          balance: 0,
          limit: 0,
          cutoffDay: null,
          dueDay: null,
          colorIdx: 5,
          note: 'Bills and coins on hand',
          system: true
        }
      ],
      transactions: []
    };
  }

  /* ---------- App State ---------- */
  let state = null;
  let activeTab = 'home';
  const nowInit = new Date();
  let viewYear = nowInit.getFullYear();
  let viewMonth = nowInit.getMonth(); // 0..11
  let activityFilter = { type: 'all', categoryId: 'all', accountId: 'all', search: '' };
  let catTab = 'income';
  let deferredInstallPrompt = null;
  let toastTimer = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.cards) && Array.isArray(parsed.categories) && Array.isArray(parsed.transactions)) {
          return parsed;
        }
      }
    } catch (_) {}
    const seeded = createSampleState();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
    } catch (_) {}
    return seeded;
  }

  function saveState(next = state) {
    state = next;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  state = loadState();

  /* ---------- Theme ---------- */
  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = saved || (prefersDark ? 'dark' : 'light');
    applyTheme(theme);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);
    const btn = document.getElementById('theme-toggle-btn');
    if (btn) btn.innerHTML = svg(theme === 'dark' ? 'sun' : 'moon', 18);
    const metaTheme = document.getElementById('meta-theme-color');
    if (metaTheme) metaTheme.setAttribute('content', theme === 'dark' ? '#0D1211' : '#0F514E');
  }

  /* ---------- Toast ---------- */
  function toast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
  }

  /* ---------- Balance Accounting ---------- */
  function getCard(id) {
    return state.cards.find((c) => c.id === id);
  }

  function getCategory(id) {
    return state.categories.find((c) => c.id === id);
  }

  function applyTxEffect(tx, sign) {
    // sign = +1 apply, -1 reverse
    const amt = Number(tx.amount) || 0;
    if (tx.type === 'expense') {
      const acc = getCard(tx.accountId);
      if (!acc) return;
      if (acc.type === 'credit') {
        acc.balance = round2(acc.balance + sign * amt);
      } else {
        acc.balance = round2(acc.balance - sign * amt);
      }
    } else if (tx.type === 'income') {
      const acc = getCard(tx.accountId);
      if (!acc) return;
      if (acc.type === 'credit') {
        acc.balance = round2(acc.balance - sign * amt);
      } else {
        acc.balance = round2(acc.balance + sign * amt);
      }
    } else if (tx.type === 'transfer') {
      const from = getCard(tx.fromAccountId);
      const to = getCard(tx.toCardId);
      if (from) {
        if (from.type === 'credit') from.balance = round2(from.balance + sign * amt);
        else from.balance = round2(from.balance - sign * amt);
      }
      if (to) {
        to.balance = round2(to.balance - sign * amt);
      }
    }
  }

  /* ---------- Month Helpers ---------- */
  function monthTransactions(year = viewYear, month = viewMonth) {
    const prefix = `${year}-${String(month + 1).padStart(2, '0')}`;
    return state.transactions
      .filter((t) => t.date && t.date.startsWith(prefix))
      .sort((a, b) => (b.date.localeCompare(a.date) || b.id.localeCompare(a.id)));
  }

  function updateMonthLabel() {
    const label = new Date(viewYear, viewMonth, 1).toLocaleDateString('en-US', {
      month: 'long',
      year: 'numeric'
    });
    document.getElementById('month-label').textContent = label;
  }

  function totalsForCards() {
    let liquid = 0;
    let debt = 0;
    let creditLimit = 0;
    for (const c of state.cards) {
      if (c.type === 'credit') {
        debt += Math.max(0, Number(c.balance) || 0);
        creditLimit += Math.max(0, Number(c.limit) || 0);
      } else {
        liquid += Number(c.balance) || 0;
      }
    }
    return {
      liquid: round2(liquid),
      debt: round2(debt),
      net: round2(liquid - debt),
      creditLimit: round2(creditLimit),
      utilPct: creditLimit > 0 ? Math.min(100, Math.round((debt / creditLimit) * 100)) : 0
    };
  }

  function categoryTotals(type, txs) {
    const map = new Map();
    let total = 0;
    for (const t of txs) {
      if (t.type !== type) continue;
      const amt = Number(t.amount) || 0;
      total += amt;
      const entry = map.get(t.categoryId) || { amount: 0, count: 0 };
      entry.amount += amt;
      entry.count += 1;
      map.set(t.categoryId, entry);
    }
    const items = [];
    for (const [catId, data] of map.entries()) {
      const cat = getCategory(catId) || { id: catId, name: 'Uncategorized', icon: 'tag', color: '#64748B', type };
      items.push({
        cat,
        amount: round2(data.amount),
        count: data.count,
        pct: total > 0 ? Math.round((data.amount / total) * 100) : 0
      });
    }
    items.sort((a, b) => b.amount - a.amount);
    return { total: round2(total), items };
  }

  /* ---------- Render Shared Rows ---------- */
  function renderTxRow(tx) {
    const isTransfer = tx.type === 'transfer';
    const cat = isTransfer ? null : getCategory(tx.categoryId);
    const iconName = isTransfer ? 'transfer' : (cat ? cat.icon : 'tag');
    const color = isTransfer ? '#1D4ED8' : (cat ? cat.color : '#64748B');
    const title = isTransfer
      ? `Payment → ${(getCard(tx.toCardId)?.name || 'Card')}`
      : (cat ? cat.name : 'Uncategorized');

    let accountLabel = '';
    if (isTransfer) {
      accountLabel = `${getCard(tx.fromAccountId)?.name || 'Account'} → ${getCard(tx.toCardId)?.name || 'Card'}`;
    } else {
      const acc = getCard(tx.accountId);
      accountLabel = acc ? `${acc.name}${acc.last4 ? ` ·${acc.last4}` : ''}` : 'Account';
    }

    const amtClass = tx.type === 'income' ? 'amount-income' : tx.type === 'expense' ? 'amount-expense' : 'amount-transfer';
    const amtText = tx.type === 'income' ? fmtMXN(tx.amount, { sign: true }) : tx.type === 'expense' ? `−${fmtMXN(tx.amount)}` : fmtMXN(tx.amount);

    return `
      <button type="button" class="tx-row" data-edit-tx="${esc(tx.id)}">
        <span class="tx-icon" style="background:${color}1a;color:${color};">${svg(iconName, 18)}</span>
        <div class="tx-body">
          <div class="tx-title">${esc(title)}</div>
          ${tx.note ? `<div class="tx-note">${esc(tx.note)}</div>` : ''}
          <div class="tx-meta">
            <span class="tx-account-tag">${esc(accountLabel)}</span>
            ${tx.note ? `<span title="Includes note" style="display:inline-flex;align-items:center;gap:2px;">${svg('note', 12)} Note</span>` : ''}
          </div>
        </div>
        <div class="tx-amount tabular ${amtClass}">${amtText}</div>
      </button>
    `;
  }

  /* ---------- Render Home View ---------- */
  function renderHome() {
    const container = document.getElementById('view-home');
    const mTxs = monthTransactions();
    const incomeSum = round2(mTxs.filter((t) => t.type === 'income').reduce((s, t) => s + Number(t.amount), 0));
    const expenseSum = round2(mTxs.filter((t) => t.type === 'expense').reduce((s, t) => s + Number(t.amount), 0));
    const netFlow = round2(incomeSum - expenseSum);
    const bal = totalsForCards();

    const creditCards = state.cards
      .filter((c) => c.type === 'credit')
      .map((c) => ({ card: c, due: getNextOccurrence(c.dueDay), cut: getNextOccurrence(c.cutoffDay) }))
      .sort((a, b) => (a.due?.daysLeft ?? 999) - (b.due?.daysLeft ?? 999));

    const incBreakdown = categoryTotals('income', mTxs);
    const recent = mTxs.slice(0, 5);

    const demoBanner = state.isDemo ? `
      <div class="demo-banner">
        <span>Showing sample MXN data</span>
        <div class="demo-banner-actions">
          <button type="button" class="link-btn" id="banner-clear-demo">Start fresh</button>
        </div>
      </div>
    ` : '';

    const dueHtml = creditCards.length ? `
      <div class="due-list">
        ${creditCards.map(({ card, due, cut }) => {
          const solid = (CARD_COLORS[card.colorIdx] || CARD_COLORS[0]).solid;
          const badgeCls = due ? (due.urgency === 'danger' ? 'badge-danger' : due.urgency === 'warn' ? 'badge-warn' : 'badge-ok') : 'badge-neutral';
          return `
            <div class="due-item">
              <div class="due-dot" style="background:${solid};"></div>
              <div class="due-info">
                <div class="due-name">
                  <span>${esc(card.name)}</span>
                  ${card.last4 ? `<span style="font-size:0.75rem;color:var(--text-muted);font-weight:500;">··${esc(card.last4)}</span>` : ''}
                </div>
                <div class="due-meta">
                  ${due ? `<span class="badge ${badgeCls}">Due ${esc(due.label)} · ${esc(due.countdown)}</span>` : '<span>No due day set</span>'}
                  ${cut ? `<span>Cut-off ${esc(cut.label)}</span>` : ''}
                </div>
              </div>
              <div class="due-right">
                <span class="due-amount tabular">${fmtMXN(card.balance)}</span>
                ${card.balance > 0 ? `<button type="button" class="pay-chip" data-pay-card="${esc(card.id)}">Pay</button>` : `<span class="badge badge-ok">Paid</span>`}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    ` : `
      <div class="empty-state" style="padding:18px 8px;">
        <p>No credit cards registered yet.</p>
        <button type="button" class="text-btn" id="home-add-card-btn" style="margin-top:6px;">+ Register a credit card</button>
      </div>
    `;

    const incHtml = incBreakdown.items.length ? `
      <div class="cat-bars">
        ${incBreakdown.items.slice(0, 5).map(({ cat, amount, count, pct }) => `
          <div class="cat-bar-row" data-jump-cat="${esc(cat.id)}" data-jump-type="income">
            <div class="cat-bar-top">
              <div class="cat-bar-label">
                <span class="cat-bar-icon" style="background:${cat.color}1a;color:${cat.color};">${svg(cat.icon, 15)}</span>
                <span class="cat-bar-name">${esc(cat.name)}</span>
                <span class="cat-bar-meta">${count}</span>
              </div>
              <div class="cat-bar-amount tabular">
                ${fmtMXN(amount)}<span class="cat-bar-pct">${pct}%</span>
              </div>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width:${pct}%;background:${cat.color};"></div>
            </div>
          </div>
        `).join('')}
      </div>
    ` : `
      <div class="empty-state" style="padding:16px 8px;">
        <p>No income recorded for this month yet.</p>
      </div>
    `;

    const recentHtml = recent.length ? `
      <div class="tx-list">${recent.map(renderTxRow).join('')}</div>
    ` : `
      <div class="empty-state" style="padding:18px 8px;">
        <div class="empty-state-icon">${svg('note', 20)}</div>
        <h3>No records this month</h3>
        <p>Tap the + button to log an expense or income with a note.</p>
      </div>
    `;

    container.innerHTML = `
      ${demoBanner}
      <div class="hero-card">
        <div class="hero-label">Net Balance (Debit + Cash − Debt)</div>
        <div class="hero-balance tabular">${fmtMXN(bal.net)}<span class="hero-currency">MXN</span></div>
        <div class="hero-sub">Monthly cash flow: <strong class="tabular">${fmtMXN(netFlow, { sign: true })}</strong></div>
        <div class="hero-stats">
          <div class="hero-stat">
            <div class="hero-stat-label">Income</div>
            <div class="hero-stat-value tabular">${fmtMXN(incomeSum, { compact: incomeSum >= 10000 })}</div>
          </div>
          <div class="hero-stat">
            <div class="hero-stat-label">Expenses</div>
            <div class="hero-stat-value tabular">${fmtMXN(expenseSum, { compact: expenseSum >= 10000 })}</div>
          </div>
          <div class="hero-stat">
            <div class="hero-stat-label">Card Debt</div>
            <div class="hero-stat-value tabular">${fmtMXN(bal.debt, { compact: bal.debt >= 10000 })}</div>
          </div>
        </div>
      </div>

      <section class="card">
        <div class="section-header">
          <div>
            <h2 class="section-title">Upcoming Payment Days</h2>
            <p class="section-subtitle">Credit cards sorted by due date</p>
          </div>
          <button type="button" class="text-btn" data-goto="cards">Manage</button>
        </div>
        ${dueHtml}
      </section>

      <section class="card">
        <div class="section-header">
          <div>
            <h2 class="section-title">Income by Category</h2>
            <p class="section-subtitle tabular">Total: ${fmtMXN(incBreakdown.total)} MXN</p>
          </div>
          <button type="button" class="text-btn" data-goto="categories">Organize</button>
        </div>
        ${incHtml}
      </section>

      <section class="card">
        <div class="section-header">
          <h2 class="section-title">Recent Activity</h2>
          <button type="button" class="text-btn" data-goto="activity">See all</button>
        </div>
        ${recentHtml}
      </section>
    `;

    container.querySelector('#banner-clear-demo')?.addEventListener('click', confirmClearDemo);
    container.querySelector('#home-add-card-btn')?.addEventListener('click', () => openCardSheet());
    bindDynamicTriggers(container);
  }

  /* ---------- Render Cards View ---------- */
  function renderCards() {
    const container = document.getElementById('view-cards');
    const bal = totalsForCards();
    const creditCards = state.cards.filter((c) => c.type === 'credit');
    const debitCards = state.cards.filter((c) => c.type !== 'credit');

    const renderCreditCard = (c) => {
      const style = CARD_COLORS[c.colorIdx] || CARD_COLORS[0];
      const owed = Math.max(0, Number(c.balance) || 0);
      const limit = Math.max(0, Number(c.limit) || 0);
      const avail = Math.max(0, round2(limit - owed));
      const pct = limit > 0 ? Math.min(100, Math.round((owed / limit) * 100)) : 0;
      const due = getNextOccurrence(c.dueDay);
      const cut = getNextOccurrence(c.cutoffDay);

      return `
        <article class="bank-card" style="background:${style.value};">
          <div class="bank-card-top">
            <div>
              <div class="bank-card-name">${esc(c.name)}</div>
              <div class="bank-card-digits">${c.last4 ? `•••• •••• •••• ${esc(c.last4)}` : 'Credit Card'}</div>
            </div>
            <span class="bank-card-type">Credit</span>
          </div>

          <div class="bank-card-balance-label">Current Balance Owed</div>
          <div class="bank-card-balance tabular">${fmtMXN(owed)} <span style="font-size:0.8rem;opacity:0.8;">MXN</span></div>

          ${limit > 0 ? `
            <div class="bank-card-util">
              <div class="bank-card-util-track">
                <div class="bank-card-util-fill" style="width:${pct}%;${pct >= 70 ? 'background:#fda4af;' : pct >= 35 ? 'background:#fde68a;' : ''}"></div>
              </div>
              <div class="bank-card-util-meta tabular">
                <span>${pct}% of ${fmtMXN(limit, { compact: true })} limit</span>
                <span>Avail: ${fmtMXN(avail, { compact: true })}</span>
              </div>
            </div>
          ` : ''}

          <div class="bank-card-dates">
            ${cut ? `<span class="card-date-chip">Cut-off: Day ${c.cutoffDay} (${esc(cut.label)})</span>` : ''}
            ${due ? `<span class="card-date-chip">Due: Day ${c.dueDay} · ${esc(due.countdown)}</span>` : ''}
          </div>

          ${c.note ? `<div class="bank-card-note">${esc(c.note)}</div>` : ''}

          <div class="bank-card-actions">
            <button type="button" class="card-action-btn primary" data-pay-card="${esc(c.id)}">Pay Card</button>
            <button type="button" class="card-action-btn" data-edit-card="${esc(c.id)}">Edit</button>
          </div>
        </article>
      `;
    };

    const renderDebitCard = (c) => {
      const style = CARD_COLORS[c.colorIdx] || CARD_COLORS[2];
      const recur = c.dueDay ? getNextOccurrence(c.dueDay) : null;
      return `
        <article class="bank-card" style="background:${style.value};">
          <div class="bank-card-top">
            <div>
              <div class="bank-card-name">${esc(c.name)}</div>
              <div class="bank-card-digits">${c.last4 ? `•••• •••• •••• ${esc(c.last4)}` : (c.type === 'cash' ? 'Cash on hand' : 'Debit Card')}</div>
            </div>
            <span class="bank-card-type">${c.type === 'cash' ? 'Cash' : 'Debit'}</span>
          </div>

          <div class="bank-card-balance-label">Available Balance</div>
          <div class="bank-card-balance tabular">${fmtMXN(c.balance)} <span style="font-size:0.8rem;opacity:0.8;">MXN</span></div>

          ${recur ? `<div class="bank-card-dates"><span class="card-date-chip">Recurring day: ${c.dueDay} (${esc(recur.label)})</span></div>` : ''}
          ${c.note ? `<div class="bank-card-note">${esc(c.note)}</div>` : ''}

          <div class="bank-card-actions">
            <button type="button" class="card-action-btn" data-edit-card="${esc(c.id)}">Edit Balance & Details</button>
          </div>
        </article>
      `;
    };

    container.innerHTML = `
      <div class="summary-strip">
        <div class="summary-tile">
          <div class="summary-tile-label">Debit & Cash</div>
          <div class="summary-tile-value tabular amount-income">${fmtMXN(bal.liquid, { compact: bal.liquid >= 10000 })}</div>
        </div>
        <div class="summary-tile">
          <div class="summary-tile-label">Credit Owed</div>
          <div class="summary-tile-value tabular amount-expense">${fmtMXN(bal.debt, { compact: bal.debt >= 10000 })}</div>
        </div>
        <div class="summary-tile">
          <div class="summary-tile-label">Utilization</div>
          <div class="summary-tile-value tabular">${bal.creditLimit > 0 ? `${bal.utilPct}%` : '—'}</div>
        </div>
      </div>

      <button type="button" class="btn btn-primary btn-full" id="add-card-btn">
        ${svg('plus', 18)} Register Card
      </button>

      <div class="section-header" style="margin-bottom:-4px;">
        <h2 class="section-title">Credit Cards (${creditCards.length})</h2>
      </div>
      ${creditCards.length ? creditCards.map(renderCreditCard).join('') : `
        <div class="card empty-state">
          <p>Register your credit cards to track limits, balances, cut-off dates, and payment due days.</p>
        </div>
      `}

      <div class="section-header" style="margin:6px 0 -4px;">
        <h2 class="section-title">Debit Cards & Cash (${debitCards.length})</h2>
      </div>
      ${debitCards.map(renderDebitCard).join('')}
    `;

    container.querySelector('#add-card-btn').addEventListener('click', () => openCardSheet());
    bindDynamicTriggers(container);
  }

  /* ---------- Render Activity View ---------- */
  function renderActivity() {
    const container = document.getElementById('view-activity');
    const mTxs = monthTransactions();
    const q = activityFilter.search.trim().toLowerCase();

    const filtered = mTxs.filter((tx) => {
      if (activityFilter.type !== 'all' && tx.type !== activityFilter.type) return false;
      if (activityFilter.categoryId !== 'all' && tx.categoryId !== activityFilter.categoryId) return false;
      if (activityFilter.accountId !== 'all') {
        const hit = tx.accountId === activityFilter.accountId
          || tx.fromAccountId === activityFilter.accountId
          || tx.toCardId === activityFilter.accountId;
        if (!hit) return false;
      }
      if (q) {
        const catName = (getCategory(tx.categoryId)?.name || '').toLowerCase();
        const accName = (getCard(tx.accountId)?.name || '').toLowerCase();
        const fromName = (getCard(tx.fromAccountId)?.name || '').toLowerCase();
        const toName = (getCard(tx.toCardId)?.name || '').toLowerCase();
        const note = (tx.note || '').toLowerCase();
        const amt = String(tx.amount);
        if (!`${catName} ${accName} ${fromName} ${toName} ${note} ${amt}`.includes(q)) return false;
      }
      return true;
    });

    // Group by date
    const groups = new Map();
    for (const tx of filtered) {
      if (!groups.has(tx.date)) groups.set(tx.date, []);
      groups.get(tx.date).push(tx);
    }

    const groupsHtml = filtered.length ? [...groups.entries()].map(([date, list]) => {
      const dayNet = round2(list.reduce((s, t) => {
        if (t.type === 'income') return s + Number(t.amount);
        if (t.type === 'expense') return s - Number(t.amount);
        return s;
      }, 0));
      return `
        <div class="tx-group-header">
          <span>${esc(formatDateHeading(date))}</span>
          <span class="tabular">${dayNet !== 0 ? fmtMXN(dayNet, { sign: true }) : ''}</span>
        </div>
        ${list.map(renderTxRow).join('')}
      `;
    }).join('') : `
      <div class="empty-state">
        <div class="empty-state-icon">${svg('search', 20)}</div>
        <h3>No matching records</h3>
        <p>Try clearing filters or tap + to add a new record.</p>
      </div>
    `;

    const filteredIncome = round2(filtered.filter((t) => t.type === 'income').reduce((s, t) => s + Number(t.amount), 0));
    const filteredExpense = round2(filtered.filter((t) => t.type === 'expense').reduce((s, t) => s + Number(t.amount), 0));

    container.innerHTML = `
      <div class="search-box">
        ${svg('search', 17)}
        <input type="search" id="activity-search" class="search-input" placeholder="Search notes, categories, cards..." value="${esc(activityFilter.search)}" />
      </div>

      <div class="pill-row">
        ${['all', 'income', 'expense', 'transfer'].map((t) => `
          <button type="button" class="filter-pill ${activityFilter.type === t ? 'active' : ''}" data-filter-type="${t}">
            ${t === 'all' ? 'All' : t === 'income' ? 'Income' : t === 'expense' ? 'Expenses' : 'Payments'}
          </button>
        `).join('')}
      </div>

      <div class="filter-selects">
        <select id="activity-cat-filter" class="select-compact" aria-label="Filter by category">
          <option value="all">All categories</option>
          ${state.categories.map((c) => `<option value="${esc(c.id)}" ${activityFilter.categoryId === c.id ? 'selected' : ''}>${esc(c.name)} (${c.type})</option>`).join('')}
        </select>
        <select id="activity-acc-filter" class="select-compact" aria-label="Filter by card or account">
          <option value="all">All cards</option>
          ${state.cards.map((c) => `<option value="${esc(c.id)}" ${activityFilter.accountId === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}
        </select>
      </div>

      <div class="card" style="padding:12px 14px;">
        <div style="display:flex;justify-content:space-between;font-size:0.8rem;color:var(--text-secondary);margin-bottom:8px;padding-bottom:8px;border-bottom:1px solid var(--border);">
          <span>${filtered.length} record${filtered.length === 1 ? '' : 's'}</span>
          <span class="tabular">
            <strong class="amount-income">+${fmtMXN(filteredIncome, { compact: true })}</strong>
            &nbsp;·&nbsp;
            <strong class="amount-expense">−${fmtMXN(filteredExpense, { compact: true })}</strong>
          </span>
        </div>
        <div class="tx-list">${groupsHtml}</div>
      </div>
    `;

    const searchInput = container.querySelector('#activity-search');
    searchInput.addEventListener('input', (e) => {
      activityFilter.search = e.target.value;
      const pos = e.target.selectionStart;
      renderActivity();
      const refreshed = document.getElementById('activity-search');
      if (refreshed) {
        refreshed.focus();
        refreshed.setSelectionRange(pos, pos);
      }
    });

    container.querySelectorAll('[data-filter-type]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activityFilter.type = btn.dataset.filterType;
        renderActivity();
      });
    });
    container.querySelector('#activity-cat-filter').addEventListener('change', (e) => {
      activityFilter.categoryId = e.target.value;
      renderActivity();
    });
    container.querySelector('#activity-acc-filter').addEventListener('change', (e) => {
      activityFilter.accountId = e.target.value;
      renderActivity();
    });

    bindDynamicTriggers(container);
  }

  /* ---------- Render Categories & Settings View ---------- */
  function renderCategories() {
    const container = document.getElementById('view-categories');
    const mTxs = monthTransactions();
    const breakdown = categoryTotals(catTab, mTxs);
    const amountByCat = new Map(breakdown.items.map((i) => [i.cat.id, i]));
    const cats = state.categories.filter((c) => c.type === catTab);

    const rowsHtml = cats.map((cat) => {
      const stats = amountByCat.get(cat.id) || { amount: 0, count: 0, pct: 0 };
      return `
        <div class="cat-manage-row">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1;cursor:pointer;" data-jump-cat="${esc(cat.id)}" data-jump-type="${esc(cat.type)}">
            <span class="tx-icon" style="width:36px;height:36px;background:${cat.color}1a;color:${cat.color};">${svg(cat.icon, 17)}</span>
            <div style="min-width:0;flex:1;">
              <div style="font-size:0.9rem;font-weight:600;display:flex;align-items:center;justify-content:space-between;gap:8px;">
                <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(cat.name)}</span>
                <span class="tabular" style="font-size:0.86rem;">${fmtMXN(stats.amount)}</span>
              </div>
              <div style="display:flex;align-items:center;gap:8px;margin-top:4px;">
                <div class="progress-track" style="height:5px;flex:1;">
                  <div class="progress-fill" style="width:${stats.pct}%;background:${cat.color};"></div>
                </div>
                <span style="font-size:0.72rem;color:var(--text-muted);width:66px;text-align:right;">${stats.pct}% · ${stats.count}</span>
              </div>
            </div>
          </div>
          <button type="button" class="icon-btn" style="width:32px;height:32px;" data-edit-cat="${esc(cat.id)}" aria-label="Edit ${esc(cat.name)}">${svg('edit', 15)}</button>
        </div>
      `;
    }).join('');

    container.innerHTML = `
      <div class="segmented">
        <button type="button" class="seg-btn ${catTab === 'income' ? 'active income' : ''}" data-cattab="income">Income Categories</button>
        <button type="button" class="seg-btn ${catTab === 'expense' ? 'active expense' : ''}" data-cattab="expense">Expense Categories</button>
      </div>

      <section class="card">
        <div class="section-header">
          <div>
            <h2 class="section-title">${catTab === 'income' ? 'Income' : 'Expense'} Breakdown</h2>
            <p class="section-subtitle tabular">Total this month: ${fmtMXN(breakdown.total)} MXN</p>
          </div>
          <button type="button" class="pay-chip" id="add-cat-btn">+ New</button>
        </div>
        <div>${rowsHtml}</div>
      </section>

      <section class="card">
        <div class="section-header">
          <div>
            <h2 class="section-title">Android App & Data</h2>
            <p class="section-subtitle">Stored privately offline on this device</p>
          </div>
        </div>

        <div class="utility-row">
          <div class="utility-info">
            <strong>Install on Android</strong>
            <span>${deferredInstallPrompt ? 'Ready to add Cartera to your home screen.' : 'In Chrome, tap ⋮ menu → "Install app" or "Add to Home screen".'}</span>
          </div>
          ${deferredInstallPrompt ? `<button type="button" class="btn btn-primary" style="padding:8px 12px;font-size:0.8rem;" id="install-pwa-btn">${svg('install', 15)} Install</button>` : ''}
        </div>

        <div class="utility-row">
          <div class="utility-info">
            <strong>Backup JSON</strong>
            <span>Export or restore cards, categories & notes</span>
          </div>
          <div style="display:flex;gap:6px;">
            <button type="button" class="btn btn-secondary" style="padding:7px 10px;font-size:0.78rem;" id="export-btn" title="Export JSON">${svg('download', 15)} Export</button>
            <button type="button" class="btn btn-secondary" style="padding:7px 10px;font-size:0.78rem;" id="import-btn" title="Import JSON">${svg('upload', 15)} Import</button>
          </div>
        </div>

        <div class="utility-row">
          <div class="utility-info">
            <strong>Clear & Start Fresh</strong>
            <span>Wipes all records & cards (keeps default categories)</span>
          </div>
          <button type="button" class="btn btn-danger" style="padding:7px 12px;font-size:0.78rem;" id="reset-empty-btn">Reset</button>
        </div>

        <div class="utility-row">
          <div class="utility-info">
            <strong>Load Sample Data</strong>
            <span>Explore Cartera with demo MXN cards & notes</span>
          </div>
          <button type="button" class="btn btn-secondary" style="padding:7px 12px;font-size:0.78rem;" id="load-demo-btn">Load</button>
        </div>
      </section>
    `;

    container.querySelectorAll('[data-cattab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        catTab = btn.dataset.cattab;
        renderCategories();
      });
    });
    container.querySelector('#add-cat-btn').addEventListener('click', () => openCategorySheet(null, catTab));
    container.querySelector('#export-btn').addEventListener('click', exportBackup);
    container.querySelector('#import-btn').addEventListener('click', () => document.getElementById('import-file-input').click());
    container.querySelector('#reset-empty-btn').addEventListener('click', confirmClearDemo);
    container.querySelector('#load-demo-btn').addEventListener('click', () => {
      if (!confirm('Replace current data with sample MXN demo data?')) return;
      saveState(createSampleState());
      renderAll();
      toast('Sample data loaded');
    });
    container.querySelector('#install-pwa-btn')?.addEventListener('click', async () => {
      if (!deferredInstallPrompt) return;
      deferredInstallPrompt.prompt();
      await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      renderCategories();
    });

    bindDynamicTriggers(container);
  }

  function bindDynamicTriggers(scope) {
    scope.querySelectorAll('[data-goto]').forEach((el) => {
      el.addEventListener('click', () => switchTab(el.dataset.goto));
    });
    scope.querySelectorAll('[data-edit-tx]').forEach((el) => {
      el.addEventListener('click', () => openTxSheet(el.dataset.editTx));
    });
    scope.querySelectorAll('[data-pay-card]').forEach((el) => {
      el.addEventListener('click', () => openTxSheet(null, { type: 'transfer', toCardId: el.dataset.payCard }));
    });
    scope.querySelectorAll('[data-edit-card]').forEach((el) => {
      el.addEventListener('click', () => openCardSheet(el.dataset.editCard));
    });
    scope.querySelectorAll('[data-edit-cat]').forEach((el) => {
      el.addEventListener('click', () => openCategorySheet(el.dataset.editCat));
    });
    scope.querySelectorAll('[data-jump-cat]').forEach((el) => {
      el.addEventListener('click', () => {
        activityFilter = {
          type: el.dataset.jumpType || 'all',
          categoryId: el.dataset.jumpCat,
          accountId: 'all',
          search: ''
        };
        switchTab('activity');
      });
    });
  }

  function switchTab(tab) {
    activeTab = tab;
    document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
    document.getElementById(`view-${tab}`).classList.add('active');
    document.querySelectorAll('.nav-item').forEach((n) => {
      n.classList.toggle('active', n.dataset.tab === tab);
    });
    renderActive();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function renderActive() {
    updateMonthLabel();
    if (activeTab === 'home') renderHome();
    else if (activeTab === 'cards') renderCards();
    else if (activeTab === 'activity') renderActivity();
    else if (activeTab === 'categories') renderCategories();
  }

  function renderAll() {
    renderActive();
  }

  /* ---------- Sheets Helpers ---------- */
  function openSheet(id) {
    document.getElementById(id).classList.add('open');
  }
  function closeSheet(id) {
    document.getElementById(id).classList.remove('open');
  }

  /* ---------- Transaction Sheet ---------- */
  let currentTxType = 'expense';

  function renderTxTypeUI() {
    document.querySelectorAll('#tx-type-seg .seg-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.type === currentTxType);
    });
    const isTransfer = currentTxType === 'transfer';
    document.getElementById('tx-category-wrap').classList.toggle('hidden', isTransfer);
    document.getElementById('tx-account-wrap').classList.toggle('hidden', isTransfer);
    document.getElementById('tx-transfer-wrap').classList.toggle('hidden', !isTransfer);
    document.getElementById('tx-pay-full-wrap').classList.toggle('hidden', !isTransfer);

    if (!isTransfer) {
      const cats = state.categories.filter((c) => c.type === currentTxType);
      const selectedInput = document.getElementById('tx-category-id');
      if (!cats.some((c) => c.id === selectedInput.value)) {
        selectedInput.value = cats[0]?.id || '';
      }
      const chipGrid = document.getElementById('tx-category-chips');
      chipGrid.innerHTML = cats.map((c) => `
        <button type="button" class="cat-chip ${selectedInput.value === c.id ? 'selected' : ''}" data-pick-cat="${esc(c.id)}">
          <span style="color:${c.color};display:inline-flex;">${svg(c.icon, 14)}</span>
          <span>${esc(c.name)}</span>
        </button>
      `).join('');
      chipGrid.querySelectorAll('[data-pick-cat]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedInput.value = btn.dataset.pickCat;
          chipGrid.querySelectorAll('.cat-chip').forEach((x) => x.classList.toggle('selected', x === btn));
        });
      });
    } else {
      updatePayFullChip();
    }
  }

  function updatePayFullChip() {
    const toId = document.getElementById('tx-to-card').value;
    const card = getCard(toId);
    const wrap = document.getElementById('tx-pay-full-wrap');
    const btn = document.getElementById('tx-pay-full-btn');
    if (card && card.balance > 0) {
      wrap.classList.remove('hidden');
      btn.textContent = `Pay full balance (${fmtMXN(card.balance)})`;
      btn.dataset.amount = String(round2(card.balance));
    } else {
      wrap.classList.add('hidden');
    }
  }

  function populateTxAccountSelects() {
    const allOpts = state.cards.map((c) => `<option value="${esc(c.id)}">${esc(c.name)}${c.last4 ? ` (··${esc(c.last4)})` : ''} — ${c.type === 'credit' ? 'Owed ' : ''}${fmtMXN(c.balance)}</option>`).join('');
    document.getElementById('tx-account-id').innerHTML = allOpts;

    const debitOpts = state.cards.filter((c) => c.type !== 'credit')
      .map((c) => `<option value="${esc(c.id)}">${esc(c.name)} (${fmtMXN(c.balance)})</option>`).join('');
    document.getElementById('tx-from-account').innerHTML = debitOpts || allOpts;

    const creditCards = state.cards.filter((c) => c.type === 'credit');
    document.getElementById('tx-to-card').innerHTML = creditCards.length
      ? creditCards.map((c) => `<option value="${esc(c.id)}">${esc(c.name)} (Owed ${fmtMXN(c.balance)})</option>`).join('')
      : '<option value="">No credit cards yet</option>';
  }

  function openTxSheet(editId = null, preset = {}) {
    populateTxAccountSelects();
    const isEdit = Boolean(editId);
    const tx = isEdit ? state.transactions.find((t) => t.id === editId) : null;

    document.getElementById('tx-sheet-title').textContent = isEdit ? 'Edit Record' : 'New Record';
    document.getElementById('tx-id').value = tx ? tx.id : '';
    document.getElementById('tx-delete-btn').classList.toggle('hidden', !isEdit);
    document.getElementById('tx-save-btn').textContent = isEdit ? 'Update Record' : 'Save Record';

    currentTxType = tx ? tx.type : (preset.type || 'expense');
    document.getElementById('tx-amount').value = tx ? tx.amount : (preset.amount || '');
    document.getElementById('tx-date').value = tx ? tx.date : isoToday();
    document.getElementById('tx-note').value = tx ? (tx.note || '') : '';
    document.getElementById('tx-category-id').value = tx?.categoryId || '';

    if (tx && tx.accountId) document.getElementById('tx-account-id').value = tx.accountId;
    if (tx && tx.fromAccountId) document.getElementById('tx-from-account').value = tx.fromAccountId;
    if (tx && tx.toCardId) document.getElementById('tx-to-card').value = tx.toCardId;
    if (!tx && preset.toCardId) document.getElementById('tx-to-card').value = preset.toCardId;

    renderTxTypeUI();
    openSheet('tx-sheet');
    if (!isEdit) setTimeout(() => document.getElementById('tx-amount').focus(), 180);
  }

  function saveTxForm(e) {
    e.preventDefault();
    const amount = round2(parseFloat(document.getElementById('tx-amount').value));
    if (!amount || amount <= 0) {
      toast('Enter a valid amount');
      document.getElementById('tx-amount').focus();
      return;
    }
    const date = document.getElementById('tx-date').value || isoToday();
    const note = document.getElementById('tx-note').value.trim();
    const id = document.getElementById('tx-id').value;

    let newTx;
    if (currentTxType === 'transfer') {
      const fromAccountId = document.getElementById('tx-from-account').value;
      const toCardId = document.getElementById('tx-to-card').value;
      if (!fromAccountId || !toCardId) {
        toast('Register a credit card first');
        return;
      }
      if (fromAccountId === toCardId) {
        toast('Pick two different accounts');
        return;
      }
      newTx = { id: id || uid('tx'), type: 'transfer', amount, date, fromAccountId, toCardId, note };
    } else {
      const categoryId = document.getElementById('tx-category-id').value;
      const accountId = document.getElementById('tx-account-id').value;
      if (!categoryId) {
        toast('Please select a category');
        return;
      }
      if (!accountId) {
        toast('Please select an account or card');
        return;
      }
      newTx = { id: id || uid('tx'), type: currentTxType, amount, date, categoryId, accountId, note };
    }

    if (id) {
      const idx = state.transactions.findIndex((t) => t.id === id);
      if (idx !== -1) {
        applyTxEffect(state.transactions[idx], -1);
        state.transactions[idx] = newTx;
      }
    } else {
      state.transactions.push(newTx);
    }
    applyTxEffect(newTx, +1);
    saveState();
    closeSheet('tx-sheet');
    // Switch view month if saved into a different month
    const [ny, nm] = date.split('-').map(Number);
    viewYear = ny;
    viewMonth = nm - 1;
    renderAll();
    toast(id ? 'Record updated' : 'Record saved');
  }

  function deleteTx() {
    const id = document.getElementById('tx-id').value;
    if (!id) return;
    if (!confirm('Delete this record? Account balance will be updated automatically.')) return;
    const idx = state.transactions.findIndex((t) => t.id === id);
    if (idx !== -1) {
      applyTxEffect(state.transactions[idx], -1);
      state.transactions.splice(idx, 1);
      saveState();
      closeSheet('tx-sheet');
      renderAll();
      toast('Record deleted');
    }
  }

  /* ---------- Card Sheet ---------- */
  let currentCardType = 'credit';
  let currentCardColorIdx = 0;

  function renderCardTypeUI() {
    document.querySelectorAll('#card-type-seg .seg-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.ctype === currentCardType);
    });
    const isCredit = currentCardType === 'credit';
    document.getElementById('card-balance-label').textContent = isCredit ? 'Current Owed (MXN)' : 'Available Balance (MXN)';
    document.getElementById('card-limit-wrap').classList.toggle('hidden', !isCredit);
    document.getElementById('card-dates-wrap').classList.toggle('hidden', !isCredit);
    document.getElementById('card-debit-day-wrap').classList.toggle('hidden', isCredit);
  }

  function renderCardSwatches() {
    const grid = document.getElementById('card-color-grid');
    grid.innerHTML = CARD_COLORS.map((c, idx) => `
      <button type="button" class="swatch ${idx === currentCardColorIdx ? 'selected' : ''}" style="background:${c.value};" data-ccolor="${idx}" aria-label="${esc(c.name)}"></button>
    `).join('');
    grid.querySelectorAll('[data-ccolor]').forEach((b) => {
      b.addEventListener('click', () => {
        currentCardColorIdx = Number(b.dataset.ccolor);
        grid.querySelectorAll('.swatch').forEach((s) => s.classList.toggle('selected', s === b));
      });
    });
  }

  function openCardSheet(editId = null) {
    const card = editId ? getCard(editId) : null;
    document.getElementById('card-sheet-title').textContent = card ? 'Edit Card' : 'Register Card';
    document.getElementById('card-id').value = card ? card.id : '';
    document.getElementById('card-delete-btn').classList.toggle('hidden', !card || Boolean(card.system));
    document.getElementById('card-type-seg').classList.toggle('hidden', Boolean(card && card.system));

    currentCardType = card ? (card.type === 'cash' ? 'debit' : card.type) : 'credit';
    currentCardColorIdx = card ? (card.colorIdx ?? 0) : 0;

    document.getElementById('card-name').value = card ? card.name : '';
    document.getElementById('card-last4').value = card ? (card.last4 || '') : '';
    document.getElementById('card-balance').value = card ? card.balance : '';
    document.getElementById('card-limit').value = card?.limit ? card.limit : '';
    document.getElementById('card-cutoff-day').value = card?.cutoffDay ? card.cutoffDay : '';
    document.getElementById('card-due-day').value = card?.type === 'credit' && card.dueDay ? card.dueDay : '';
    document.getElementById('card-debit-day').value = card?.type !== 'credit' && card?.dueDay ? card.dueDay : '';
    document.getElementById('card-note').value = card ? (card.note || '') : '';

    renderCardTypeUI();
    renderCardSwatches();
    openSheet('card-sheet');
  }

  function saveCardForm(e) {
    e.preventDefault();
    const id = document.getElementById('card-id').value;
    const existing = id ? getCard(id) : null;
    const name = document.getElementById('card-name').value.trim();
    if (!name) {
      toast('Enter a card name');
      return;
    }
    const last4 = document.getElementById('card-last4').value.replace(/\D/g, '').slice(0, 4);
    const balance = round2(parseFloat(document.getElementById('card-balance').value) || 0);
    const isCash = existing?.system;
    const type = isCash ? 'cash' : currentCardType;
    const limit = type === 'credit' ? Math.max(0, round2(parseFloat(document.getElementById('card-limit').value) || 0)) : 0;
    const clampDay = (v) => {
      const n = parseInt(v, 10);
      return Number.isFinite(n) && n >= 1 && n <= 31 ? n : null;
    };
    const cutoffDay = type === 'credit' ? clampDay(document.getElementById('card-cutoff-day').value) : null;
    const dueDay = type === 'credit'
      ? clampDay(document.getElementById('card-due-day').value)
      : clampDay(document.getElementById('card-debit-day').value);
    const note = document.getElementById('card-note').value.trim();

    if (existing) {
      Object.assign(existing, { name, type, last4, balance, limit, cutoffDay, dueDay, colorIdx: currentCardColorIdx, note });
    } else {
      state.cards.push({ id: uid('card'), name, type, last4, balance, limit, cutoffDay, dueDay, colorIdx: currentCardColorIdx, note });
    }
    saveState();
    closeSheet('card-sheet');
    renderAll();
    toast(existing ? 'Card updated' : 'Card registered');
  }

  function deleteCard() {
    const id = document.getElementById('card-id').value;
    const card = getCard(id);
    if (!card || card.system) return;
    if (!confirm(`Delete "${card.name}"? Past transactions stay in your history.`)) return;
    state.cards = state.cards.filter((c) => c.id !== id);
    saveState();
    closeSheet('card-sheet');
    renderAll();
    toast('Card deleted');
  }

  /* ---------- Category Sheet ---------- */
  let currentCatType = 'income';
  let currentCatColor = CAT_COLORS[0];
  let currentCatIcon = 'briefcase';

  function renderCatPickers() {
    document.querySelectorAll('#cat-type-seg .seg-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.ktype === currentCatType);
    });
    const cGrid = document.getElementById('cat-color-grid');
    cGrid.innerHTML = CAT_COLORS.map((col) => `
      <button type="button" class="swatch ${col === currentCatColor ? 'selected' : ''}" style="background:${col};" data-kcol="${col}" aria-label="Color ${col}"></button>
    `).join('');
    cGrid.querySelectorAll('[data-kcol]').forEach((b) => {
      b.addEventListener('click', () => {
        currentCatColor = b.dataset.kcol;
        cGrid.querySelectorAll('.swatch').forEach((x) => x.classList.toggle('selected', x === b));
      });
    });

    const iGrid = document.getElementById('cat-icon-grid');
    iGrid.innerHTML = PICKABLE_ICONS.map((name) => `
      <button type="button" class="icon-pick ${name === currentCatIcon ? 'selected' : ''}" data-kicon="${name}" aria-label="${name}">
        ${svg(name, 18)}
      </button>
    `).join('');
    iGrid.querySelectorAll('[data-kicon]').forEach((b) => {
      b.addEventListener('click', () => {
        currentCatIcon = b.dataset.kicon;
        iGrid.querySelectorAll('.icon-pick').forEach((x) => x.classList.toggle('selected', x === b));
      });
    });
  }

  function openCategorySheet(editId = null, defaultType = 'income') {
    const cat = editId ? getCategory(editId) : null;
    document.getElementById('cat-sheet-title').textContent = cat ? 'Edit Category' : 'New Category';
    document.getElementById('cat-id').value = cat ? cat.id : '';
    document.getElementById('cat-delete-btn').classList.toggle('hidden', !cat);
    document.getElementById('cat-name').value = cat ? cat.name : '';
    currentCatType = cat ? cat.type : defaultType;
    currentCatColor = cat ? cat.color : CAT_COLORS[0];
    currentCatIcon = cat ? cat.icon : (defaultType === 'income' ? 'briefcase' : 'tag');
    renderCatPickers();
    openSheet('cat-sheet');
  }

  function saveCatForm(e) {
    e.preventDefault();
    const id = document.getElementById('cat-id').value;
    const name = document.getElementById('cat-name').value.trim();
    if (!name) {
      toast('Enter a category name');
      return;
    }
    let savedId = id;
    if (id) {
      const cat = getCategory(id);
      if (cat) {
        Object.assign(cat, { name, type: currentCatType, color: currentCatColor, icon: currentCatIcon });
      }
    } else {
      savedId = uid('cat');
      state.categories.push({ id: savedId, name, type: currentCatType, color: currentCatColor, icon: currentCatIcon });
    }
    saveState();
    closeSheet('cat-sheet');
    // If tx-sheet is open, refresh its chips and select the newly created category
    if (document.getElementById('tx-sheet').classList.contains('open')) {
      currentTxType = currentCatType;
      document.getElementById('tx-category-id').value = savedId;
      renderTxTypeUI();
    }
    renderAll();
    toast(id ? 'Category updated' : 'Category created');
  }

  function deleteCategory() {
    const id = document.getElementById('cat-id').value;
    const cat = getCategory(id);
    if (!cat) return;
    const sameType = state.categories.filter((c) => c.type === cat.type && c.id !== id);
    if (sameType.length === 0) {
      toast('Keep at least one category per type');
      return;
    }
    const fallback = sameType[sameType.length - 1];
    if (!confirm(`Delete "${cat.name}"? Existing records will move to "${fallback.name}".`)) return;
    for (const t of state.transactions) {
      if (t.categoryId === id) t.categoryId = fallback.id;
    }
    state.categories = state.categories.filter((c) => c.id !== id);
    saveState();
    closeSheet('cat-sheet');
    renderAll();
    toast('Category deleted');
  }

  /* ---------- Backup & Reset ---------- */
  function confirmClearDemo() {
    if (!confirm('Clear all sample/current records and cards to start fresh? Default categories will be kept.')) return;
    saveState(createEmptyState());
    renderAll();
    toast('Ready for your personal finances');
  }

  function exportBackup() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cartera-backup-${isoToday()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast('Backup downloaded');
  }

  function importBackup(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!Array.isArray(parsed.cards) || !Array.isArray(parsed.categories) || !Array.isArray(parsed.transactions)) {
          throw new Error('Invalid format');
        }
        saveState({ ...parsed, isDemo: false });
        renderAll();
        toast('Backup restored');
      } catch (_) {
        toast('Could not read backup file');
      }
    };
    reader.readAsText(file);
  }

  /* ---------- Wire Static UI ---------- */
  function initStaticIconsAndEvents() {
    document.querySelector('#nav-home .nav-icon').innerHTML = svg('home', 21);
    document.querySelector('#nav-cards .nav-icon').innerHTML = svg('card', 21);
    document.querySelector('#nav-activity .nav-icon').innerHTML = svg('list', 21);
    document.querySelector('#nav-categories .nav-icon').innerHTML = svg('tag', 21);
    document.getElementById('fab-add-btn').innerHTML = svg('plus', 24);
    document.getElementById('prev-month-btn').innerHTML = svg('chevLeft', 18);
    document.getElementById('next-month-btn').innerHTML = svg('chevRight', 18);

    document.querySelectorAll('[data-close]').forEach((btn) => {
      btn.innerHTML = svg('close', 18);
      btn.addEventListener('click', () => closeSheet(btn.dataset.close));
    });

    document.querySelectorAll('.sheet-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) backdrop.classList.remove('open');
      });
    });

    document.getElementById('theme-toggle-btn').addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });

    document.getElementById('prev-month-btn').addEventListener('click', () => {
      viewMonth -= 1;
      if (viewMonth < 0) { viewMonth = 11; viewYear -= 1; }
      renderActive();
    });

    document.getElementById('next-month-btn').addEventListener('click', () => {
      viewMonth += 1;
      if (viewMonth > 11) { viewMonth = 0; viewYear += 1; }
      renderActive();
    });

    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    document.getElementById('fab-add-btn').addEventListener('click', () => openTxSheet());

    // Header scroll shadow border
    window.addEventListener('scroll', () => {
      document.getElementById('app-header').classList.toggle('scrolled', window.scrollY > 8);
    }, { passive: true });

    // Tx form events
    document.querySelectorAll('#tx-type-seg .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentTxType = btn.dataset.type;
        renderTxTypeUI();
      });
    });
    document.getElementById('tx-to-card').addEventListener('change', updatePayFullChip);
    document.getElementById('tx-pay-full-btn').addEventListener('click', (e) => {
      document.getElementById('tx-amount').value = e.target.dataset.amount || '';
    });
    document.getElementById('tx-quick-new-cat').addEventListener('click', () => {
      openCategorySheet(null, currentTxType === 'income' ? 'income' : 'expense');
    });
    document.getElementById('tx-form').addEventListener('submit', saveTxForm);
    document.getElementById('tx-delete-btn').addEventListener('click', deleteTx);

    // Card form events
    document.querySelectorAll('#card-type-seg .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentCardType = btn.dataset.ctype;
        renderCardTypeUI();
      });
    });
    document.getElementById('card-form').addEventListener('submit', saveCardForm);
    document.getElementById('card-delete-btn').addEventListener('click', deleteCard);

    // Category form events
    document.querySelectorAll('#cat-type-seg .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentCatType = btn.dataset.ktype;
        renderCatPickers();
      });
    });
    document.getElementById('cat-form').addEventListener('submit', saveCatForm);
    document.getElementById('cat-delete-btn').addEventListener('click', deleteCategory);

    // Import input
    document.getElementById('import-file-input').addEventListener('change', (e) => {
      importBackup(e.target.files[0]);
      e.target.value = '';
    });

    // Escape closes top sheet
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      ['cat-sheet', 'card-sheet', 'tx-sheet'].forEach((id) => closeSheet(id));
    });
  }

  /* ---------- PWA Install & Service Worker ---------- */
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    if (activeTab === 'categories') renderCategories();
  });

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  /* ---------- Boot ---------- */
  initTheme();
  initStaticIconsAndEvents();
  renderAll();
})();
