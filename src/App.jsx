import { useReducer, useState, useEffect } from 'react';
import { UtensilsCrossed, ClipboardList, History } from 'lucide-react';
import {
  load,
  save,
  totals,
  unitPriceFor,
  makeLineKey,
  defaultOptionsFor,
} from './data.js';
import OrderPanel from './components/OrderPanel.jsx';
import CheckoutModal from './components/CheckoutModal.jsx';
import { MenuGrid, ProductsPage, HistoryPage } from './components/Pages.jsx';

const INIT = { past: [], items: [], future: [] };

function reducer(s, a) {
  const commit = (items) => ({ past: [...s.past, s.items], items, future: [] });
  switch (a.type) {
    case 'add': {
      const options = a.options || defaultOptionsFor(a.product);
      const lineKey = makeLineKey(a.product, options);
      const price = unitPriceFor(a.product, options);
      const ex = s.items.find((i) => (i.lineKey || i.id) === lineKey);
      return commit(
        ex
          ? s.items.map((i) =>
              (i.lineKey || i.id) === lineKey ? { ...i, qty: i.qty + 1 } : i
            )
          : [
              ...s.items,
              {
                ...a.product,
                lineKey,
                price,
                options,
                note: '',
                qty: 1,
              },
            ]
      );
    }
    case 'inc':
      return commit(
        s.items.map((i) =>
          (i.lineKey || i.id) === a.key ? { ...i, qty: i.qty + 1 } : i
        )
      );
    case 'dec':
      return commit(
        s.items
          .map((i) =>
            (i.lineKey || i.id) === a.key ? { ...i, qty: i.qty - 1 } : i
          )
          .filter((i) => i.qty > 0)
      );
    case 'note':
      return commit(
        s.items.map((i) =>
          (i.lineKey || i.id) === a.key ? { ...i, note: a.note } : i
        )
      );
    case 'remove':
      return commit(s.items.filter((i) => (i.lineKey || i.id) !== a.key));
    case 'clear':
      return s.items.length ? commit([]) : s;
    case 'undo':
      return s.past.length
        ? {
            past: s.past.slice(0, -1),
            items: s.past[s.past.length - 1],
            future: [s.items, ...s.future],
          }
        : s;
    case 'redo':
      return s.future.length
        ? {
            past: [...s.past, s.items],
            items: s.future[0],
            future: s.future.slice(1),
          }
        : s;
    case 'reset':
      return INIT;
    default:
      return s;
  }
}

const NAV = [
  { key: 'pos', label: 'Menu', Icon: UtensilsCrossed },
  { key: 'products', label: 'Products', Icon: ClipboardList },
  { key: 'history', label: 'History', Icon: History },
];

export default function App() {
  const [page, setPage] = useState('pos');
  const [order, dispatch] = useReducer(reducer, null, () =>
    load('cafe.order', INIT)
  );
  const [discount, setDiscount] = useState(() =>
    load('cafe.discount', { type: 'percent', value: 0 })
  );
  const [paymentMethod, setPaymentMethod] = useState(() =>
    load('cafe.paymentMethod', 'cash')
  );
  const [txs, setTxs] = useState(() => load('cafe.txs', []));
  const [orderNo, setOrderNo] = useState(() => load('cafe.orderNo', 1));
  const [checkout, setCheckout] = useState(false);
  const [completed, setCompleted] = useState(null);

  useEffect(() => save('cafe.order', order), [order]);
  useEffect(() => save('cafe.discount', discount), [discount]);
  useEffect(() => save('cafe.paymentMethod', paymentMethod), [paymentMethod]);
  useEffect(() => save('cafe.txs', txs), [txs]);
  useEffect(() => save('cafe.orderNo', orderNo), [orderNo]);

  const t = totals(order.items, discount);

  const confirm = (cash) => {
    const tx = {
      id: orderNo,
      date: new Date().toISOString(),
      items: order.items,
      ...t,
      paymentMethod,
      cash,
      change: cash != null ? cash - t.total : null,
    };
    setTxs((prev) => [tx, ...prev]);
    setCompleted(tx);
    setOrderNo((n) => n + 1);
    dispatch({ type: 'reset' });
    setDiscount({ type: 'percent', value: 0 });
  };

  const closeCheckout = () => {
    setCheckout(false);
    setCompleted(null);
  };

  return (
    <div className="min-h-screen lg:h-screen flex flex-col lg:flex-row bg-[#F8F7F5] text-[#1C1917] overflow-x-hidden">
      {/* Left Narrow Icon-and-Label Rail (Matches Reference) */}
      <nav
        aria-label="Primary navigation"
        className="no-print bg-white border-b lg:border-b-0 lg:border-r border-[#ECEAE6] px-4 py-3 lg:py-6 lg:px-3 lg:w-[92px] shrink-0 flex lg:flex-col items-center justify-between lg:justify-start gap-4 lg:gap-6"
      >
        {/* Brand Monogram */}
        <div
          className="font-[family-name:var(--font-serif)] text-4xl font-bold text-[#6F442B] tracking-tight select-none shrink-0"
          title="Overflow Cafe"
        >
          O<span className="text-[#C49A6C]">·</span>
        </div>

        {/* Nav Items */}
        <div className="flex lg:flex-col items-center gap-2 lg:w-full">
          {NAV.map(({ key, label, Icon }) => {
            const active = page === key;
            return (
              <button
                key={key}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => setPage(key)}
                className={`lg:w-full px-3.5 py-2 lg:py-3 rounded-2xl flex lg:flex-col items-center justify-center gap-1.5 transition-all duration-150 ${
                  active
                    ? 'bg-[#6F442B] text-white shadow-[0_6px_16px_rgba(111,68,43,0.22)]'
                    : 'text-[#8C857E] hover:bg-[#F6F5F3] hover:text-[#44403C]'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[11px] font-semibold whitespace-nowrap">
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Center Content Viewport + Optional Right Bills Sidebar */}
      <main className="flex-1 flex flex-col lg:flex-row min-w-0 min-h-0">
        <section className="no-print flex-1 overflow-y-auto px-5 py-6 sm:px-8 sm:py-7 cafe-scroll">
          {page === 'pos' && (
            <MenuGrid
              onAdd={(product, options) =>
                dispatch({ type: 'add', product, options })
              }
            />
          )}
          {page === 'products' && (
            <ProductsPage onGoToPos={() => setPage('pos')} />
          )}
          {page === 'history' && (
            <HistoryPage
              transactions={txs}
              onClear={() => setTxs([])}
              onGoToPos={() => setPage('pos')}
            />
          )}
        </section>

        {page === 'pos' && (
          <OrderPanel
            orderNo={orderNo}
            items={order.items}
            discount={discount}
            setDiscount={setDiscount}
            paymentMethod={paymentMethod}
            setPaymentMethod={setPaymentMethod}
            canUndo={order.past.length > 0}
            canRedo={order.future.length > 0}
            dispatch={dispatch}
            onCheckout={() => setCheckout(true)}
          />
        )}
      </main>

      {checkout && (
        <CheckoutModal
          total={t.total}
          paymentMethod={paymentMethod}
          completed={completed}
          onConfirm={confirm}
          onClose={closeCheckout}
          onNewOrder={closeCheckout}
        />
      )}
    </div>
  );
}
