import { useState } from 'react';
import { Search, Trash2, Eye } from 'lucide-react';
import { PRODUCTS, peso, pad, PAYMENT_METHODS } from '../data.js';
import ProductCard from './ProductCard.jsx';
import { CategoryIcon } from './ProductIllustration.jsx';
import Receipt from './Receipt.jsx';

const CATEGORIES = ['All', 'Coffee', 'Pastries'];

export function MenuGrid({ onAdd }) {
  const [cat, setCat] = useState('All');
  const [q, setQ] = useState('');

  const list = PRODUCTS.filter(
    (p) =>
      (cat === 'All' || p.category === cat) &&
      (p.name.toLowerCase().includes(q.trim().toLowerCase()) ||
        p.description.toLowerCase().includes(q.trim().toLowerCase()))
  );

  const heading = cat === 'All' ? 'All Menu' : `${cat} Menu`;

  return (
    <div className="flex flex-col gap-6">
      {/* Top Header Row: Choose Category + Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-[#1C1917] tracking-tight">
          Overflow Cafe
        </h1>
        <div className="relative w-full sm:w-80">
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search category or menu..."
            className="w-full pl-4 pr-10 py-2.5 text-sm rounded-xl bg-white border border-[#ECEAE6] text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-none focus:border-[#6F442B]"
          />
          <Search className="w-4 h-4 text-[#8C857E] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
      </div>

      {/* Category Cards Row */}
      <div className="flex flex-wrap gap-3">
        {CATEGORIES.map((c) => {
          const active = cat === c;
          return (
            <button
              key={c}
              type="button"
              aria-pressed={active}
              onClick={() => setCat(c)}
              className={`w-24 py-3.5 px-2 rounded-2xl border flex flex-col items-center justify-center gap-2 transition-all duration-150 ${
                active
                  ? 'bg-white border-[#6F442B] shadow-[0_2px_10px_rgba(111,68,43,0.10)] text-[#1C1917]'
                  : 'bg-white border-[#ECEAE6] text-[#57534E] hover:border-[#D6CEC5]'
              }`}
            >
              <CategoryIcon category={c} active={active} />
              <span className={`text-xs ${active ? 'font-bold' : 'font-medium'}`}>
                {c}
              </span>
            </button>
          );
        })}
      </div>

      {/* Section Title & Live Result Count */}
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-lg font-bold text-[#1C1917]">{heading}</h2>
        <span className="text-sm text-[#78716C] tabular-nums">
          {list.length} {list.length === 1 ? 'Item' : 'Items'} Result
        </span>
      </div>

      {/* Menu Grid */}
      {list.length === 0 ? (
        <div className="bg-white border border-[#ECEAE6] rounded-2xl py-16 px-6 text-center">
          <p className="text-sm font-medium text-[#44403C]">
            No products match “{q}”.
          </p>
          <button
            type="button"
            onClick={() => {
              setQ('');
              setCat('All');
            }}
            className="mt-3 px-4 py-2 rounded-xl border border-[#E2DFD9] text-xs font-semibold text-[#6F442B] hover:bg-[#FBF5F1]"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
          {list.map((p) => (
            <ProductCard key={p.id} product={p} onAdd={onAdd} />
          ))}
        </div>
      )}
    </div>
  );
}

export function ProductsPage({ onGoToPos }) {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#1C1917] tracking-tight">
            Product Catalog
          </h1>
          <p className="text-sm text-[#78716C] mt-1">
            {PRODUCTS.length} curated coffee and pastry items available at the counter.
          </p>
        </div>
        <button
          type="button"
          onClick={onGoToPos}
          className="px-4 py-2.5 rounded-xl bg-[#6F442B] hover:bg-[#583420] text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors"
        >
          Back to Menu POS
        </button>
      </div>

      {['Coffee', 'Pastries'].map((c) => {
        const items = PRODUCTS.filter((p) => p.category === c);
        return (
          <section key={c} className="flex flex-col gap-3.5">
            <div className="flex items-baseline justify-between">
              <h2 className="text-lg font-bold text-[#1C1917]">{c}</h2>
              <span className="text-xs text-[#78716C] tabular-nums">
                {items.length} items
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {items.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}

export function HistoryPage({ transactions, onClear, onGoToPos }) {
  const [open, setOpen] = useState(null);
  const [confirmClear, setConfirmClear] = useState(false);

  const sum = transactions.reduce((s, t) => s + t.total, 0);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#1C1917] tracking-tight">
            Sales History
          </h1>
          <p className="text-sm text-[#78716C] tabular-nums mt-1">
            {transactions.length} {transactions.length === 1 ? 'order' : 'orders'} ·{' '}
            {peso(sum)} total sales
          </p>
        </div>

        {transactions.length > 0 && (
          <button
            type="button"
            onClick={() => {
              if (!confirmClear) {
                setConfirmClear(true);
                return;
              }
              onClear();
              setConfirmClear(false);
            }}
            onBlur={() => setConfirmClear(false)}
            className={`px-4 py-2 rounded-xl border text-xs font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 ${
              confirmClear
                ? 'bg-[#FEF2F2] border-[#FCA5A5] text-[#B91C1C]'
                : 'bg-white border-[#E2DFD9] text-[#57534E] hover:bg-[#FAF9F7]'
            }`}
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>{confirmClear ? 'Confirm clear all' : 'Clear history'}</span>
          </button>
        )}
      </div>

      {!transactions.length ? (
        <div className="bg-white border border-[#ECEAE6] rounded-2xl py-16 px-6 text-center">
          <p className="text-sm font-medium text-[#44403C]">No sales recorded yet.</p>
          <p className="text-xs text-[#78716C] mt-1">
            Completed orders from the Menu POS will appear here.
          </p>
          <button
            type="button"
            onClick={onGoToPos}
            className="mt-4 px-4 py-2.5 rounded-xl bg-[#6F442B] hover:bg-[#583420] text-white text-xs font-semibold transition-colors"
          >
            Create first order
          </button>
        </div>
      ) : (
        <div className="bg-white border border-[#ECEAE6] rounded-2xl overflow-hidden shadow-[0_2px_10px_rgba(24,18,14,0.03)]">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-[#FAF9F7] border-b border-[#ECEAE6] text-left text-xs font-semibold text-[#78716C]">
                  <th className="py-3.5 px-5">Order</th>
                  <th className="py-3.5 px-5">Date & Time</th>
                  <th className="py-3.5 px-5">Method</th>
                  <th className="py-3.5 px-5 text-right">Items</th>
                  <th className="py-3.5 px-5 text-right">Total</th>
                  <th className="py-3.5 px-5 text-right">Receipt</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1EFEA]">
                {transactions.map((t) => {
                  const methodLabel =
                    PAYMENT_METHODS.find((m) => m.id === t.paymentMethod)?.label ||
                    'Cash';
                  return (
                    <tr
                      key={t.id}
                      className="hover:bg-[#FAF9F7]/70 transition-colors"
                    >
                      <td className="py-3.5 px-5 font-semibold text-[#1C1917] tabular-nums">
                        #{pad(t.id)}
                      </td>
                      <td className="py-3.5 px-5 text-[#57534E] tabular-nums">
                        {new Date(t.date).toLocaleString()}
                      </td>
                      <td className="py-3.5 px-5 text-[#57534E]">{methodLabel}</td>
                      <td className="py-3.5 px-5 text-right text-[#57534E] tabular-nums">
                        {t.qty}
                      </td>
                      <td className="py-3.5 px-5 text-right font-bold text-[#1C1917] tabular-nums">
                        {peso(t.total)}
                      </td>
                      <td className="py-3.5 px-5 text-right">
                        <button
                          type="button"
                          onClick={() => setOpen(t)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E2DFD9] bg-white hover:border-[#6F442B] text-xs font-semibold text-[#44403C] transition-colors"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>View</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {open && (
        <div
          className="fixed inset-0 z-50 bg-[#1C1917]/50 backdrop-blur-[2px] flex items-center justify-center p-4 print-overlay"
          onClick={() => setOpen(null)}
        >
          <div
            className="bg-white border border-[#ECEAE6] rounded-2xl p-6 w-full max-w-md max-h-[92vh] overflow-y-auto shadow-2xl print-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <Receipt tx={open} />
            <div className="no-print flex items-center gap-3 pt-4">
              <button
                type="button"
                onClick={() => window.print()}
                className="flex-1 py-2.5 px-4 rounded-xl border border-[#E2DFD9] bg-white hover:bg-[#FAF9F7] text-[#44403C] text-sm font-semibold transition-colors"
              >
                Print
              </button>
              <button
                type="button"
                onClick={() => setOpen(null)}
                className="flex-1 py-2.5 px-4 rounded-xl bg-[#6F442B] hover:bg-[#583420] text-white text-sm font-semibold transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
