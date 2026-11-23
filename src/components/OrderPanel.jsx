import { useState } from 'react';
import {
  Undo2,
  Redo2,
  Pencil,
  Minus,
  Plus,
  X,
  Banknote,
  CreditCard,
  Wallet,
  Trash2,
} from 'lucide-react';
import {
  peso,
  pad,
  totals,
  formatOptionsSummary,
  PAYMENT_METHODS,
} from '../data.js';
import ProductIllustration from './ProductIllustration.jsx';

const METHOD_ICONS = {
  cash: Banknote,
  debit: CreditCard,
  ewallet: Wallet,
};

export default function OrderPanel({
  orderNo,
  items,
  discount,
  setDiscount,
  paymentMethod,
  setPaymentMethod,
  canUndo,
  canRedo,
  dispatch,
  onCheckout,
}) {
  const [editingNoteKey, setEditingNoteKey] = useState(null);
  const [noteDraft, setNoteDraft] = useState('');
  const [confirmClear, setConfirmClear] = useState(false);

  const t = totals(items, discount);

  const openNote = (item) => {
    setEditingNoteKey(item.lineKey);
    setNoteDraft(item.note || '');
  };

  const saveNote = (lineKey) => {
    dispatch({ type: 'note', key: lineKey, note: noteDraft.trim() });
    setEditingNoteKey(null);
  };

  const handleClear = () => {
    if (!items.length) return;
    if (!confirmClear) {
      setConfirmClear(true);
      return;
    }
    dispatch({ type: 'clear' });
    setConfirmClear(false);
  };

  return (
    <aside className="w-full lg:w-[360px] xl:w-[380px] shrink-0 bg-white border-t lg:border-t-0 lg:border-l border-[#ECEAE6] flex flex-col min-h-0">
      {/* Header */}
      <div className="px-6 pt-6 pb-4 border-b border-[#ECEAE6] flex items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-[#1C1917] leading-tight">Bills</h2>
          <p className="text-xs text-[#78716C] tabular-nums mt-0.5">
            Order #{pad(orderNo)} · {t.qty} {t.qty === 1 ? 'item' : 'items'}
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            title="Undo"
            aria-label="Undo last order change"
            disabled={!canUndo}
            onClick={() => dispatch({ type: 'undo' })}
            className="w-9 h-9 rounded-xl border border-[#ECEAE6] bg-white hover:bg-[#F8F7F5] text-[#44403C] disabled:opacity-40 flex items-center justify-center transition-colors"
          >
            <Undo2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            title="Redo"
            aria-label="Redo last order change"
            disabled={!canRedo}
            onClick={() => dispatch({ type: 'redo' })}
            className="w-9 h-9 rounded-xl border border-[#ECEAE6] bg-white hover:bg-[#F8F7F5] text-[#44403C] disabled:opacity-40 flex items-center justify-center transition-colors"
          >
            <Redo2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Line Items */}
      <div className="flex-1 overflow-y-auto px-6 py-3 cafe-scroll">
        {items.length === 0 ? (
          <div className="py-14 px-4 text-center">
            <div className="w-12 h-12 rounded-2xl bg-[#F6F5F3] text-[#8C857E] flex items-center justify-center mx-auto mb-3">
              <Banknote className="w-5 h-5" />
            </div>
            <p className="text-sm font-medium text-[#44403C]">No items in bill yet</p>
            <p className="text-xs text-[#78716C] mt-1 leading-relaxed">
              Choose customization options on any menu card and click Add to Billing.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[#F1EFEA]">
            {items.map((item) => {
              const summary = formatOptionsSummary(item);
              const isEditing = editingNoteKey === item.lineKey;
              return (
                <div key={item.lineKey} className="py-3.5 flex flex-col gap-2">
                  <div className="flex gap-3 items-start">
                    <ProductIllustration
                      id={item.id}
                      mood={item.options?.mood || 'Hot'}
                      className="w-14 h-14"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <strong className="text-sm font-semibold text-[#1C1917] leading-snug">
                          {item.name}
                        </strong>
                        <button
                          type="button"
                          aria-label={`Remove ${item.name}`}
                          onClick={() => dispatch({ type: 'remove', key: item.lineKey })}
                          className="text-[#A8A29E] hover:text-[#B91C1C] p-0.5 rounded transition-colors shrink-0"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                      {summary && (
                        <p className="text-[11px] text-[#78716C] mt-0.5 truncate">
                          {summary}
                        </p>
                      )}

                      <div className="mt-2 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <div className="inline-flex items-center rounded-lg border border-[#ECEAE6] bg-[#FAF9F7]">
                            <button
                              type="button"
                              aria-label="Decrease quantity"
                              onClick={() => dispatch({ type: 'dec', key: item.lineKey })}
                              className="w-6 h-6 flex items-center justify-center text-[#44403C] hover:text-[#1C1917]"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-6 text-center text-xs font-semibold tabular-nums text-[#1C1917]">
                              {item.qty}
                            </span>
                            <button
                              type="button"
                              aria-label="Increase quantity"
                              onClick={() => dispatch({ type: 'inc', key: item.lineKey })}
                              className="w-6 h-6 flex items-center justify-center text-[#44403C] hover:text-[#1C1917]"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => openNote(item)}
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                              item.note
                                ? 'bg-[#FBF5F1] text-[#6F442B] border border-[#E5D5C8]'
                                : 'bg-[#F6F5F3] text-[#57534E] hover:bg-[#ECEAE6]'
                            }`}
                          >
                            <span>{item.note ? 'Edit note' : 'Notes'}</span>
                            <Pencil className="w-2.5 h-2.5" />
                          </button>
                        </div>

                        <span className="text-sm font-bold text-[#1C1917] tabular-nums shrink-0">
                          {peso(item.qty * item.price)}
                        </span>
                      </div>

                      {item.note && !isEditing && (
                        <p className="mt-1.5 text-xs text-[#6F442B] bg-[#FBF5F1] px-2.5 py-1 rounded-lg">
                          Note: {item.note}
                        </p>
                      )}
                    </div>
                  </div>

                  {isEditing && (
                    <div className="flex items-center gap-1.5 pl-17">
                      <input
                        type="text"
                        value={noteDraft}
                        onChange={(e) => setNoteDraft(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') saveNote(item.lineKey);
                          if (e.key === 'Escape') setEditingNoteKey(null);
                        }}
                        placeholder="e.g., Oat milk, less foam..."
                        autoFocus
                        className="flex-1 min-w-0 px-2.5 py-1.5 text-xs rounded-lg border border-[#D6CEC5] bg-white focus:outline-none focus:border-[#6F442B]"
                      />
                      <button
                        type="button"
                        onClick={() => saveNote(item.lineKey)}
                        className="px-2.5 py-1.5 rounded-lg bg-[#6F442B] text-white text-xs font-semibold whitespace-nowrap shrink-0"
                      >
                        Save
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Totals + Discount + Payment Method + Actions */}
      <div className="px-6 py-4 border-t border-[#ECEAE6] bg-white flex flex-col gap-4">
        <div className="flex flex-col gap-2 text-sm">
          <div className="flex justify-between items-center text-[#57534E]">
            <span>Subtotal</span>
            <span className="font-semibold text-[#1C1917] tabular-nums">
              {peso(t.subtotal)}
            </span>
          </div>

          <div className="flex justify-between items-center text-[#57534E]">
            <span>Discount</span>
            <div className="flex items-center gap-1.5">
              <select
                aria-label="Discount type"
                value={discount.type}
                onChange={(e) => setDiscount({ ...discount, type: e.target.value })}
                className="h-8 px-2 text-xs font-medium rounded-lg border border-[#E2DFD9] bg-[#FAF9F7] text-[#1C1917] focus:outline-none focus:border-[#6F442B]"
              >
                <option value="percent">%</option>
                <option value="fixed">₱</option>
              </select>
              <input
                type="number"
                min="0"
                aria-label="Discount value"
                value={discount.value}
                onChange={(e) => setDiscount({ ...discount, value: e.target.value })}
                className="w-18 h-8 px-2.5 text-xs text-right tabular-nums rounded-lg border border-[#E2DFD9] bg-[#FAF9F7] text-[#1C1917] focus:outline-none focus:border-[#6F442B]"
              />
            </div>
          </div>

          {t.disc > 0 && (
            <div className="flex justify-between items-center text-xs text-[#6F442B]">
              <span>Discount applied</span>
              <span className="tabular-nums font-medium">−{peso(t.disc)}</span>
            </div>
          )}

          <div className="border-t border-dashed border-[#E2DFD9] pt-2.5 mt-1 flex justify-between items-baseline">
            <span className="text-base font-bold text-[#1C1917]">Total</span>
            <span className="text-xl font-bold text-[#1C1917] tabular-nums">
              {peso(t.total)}
            </span>
          </div>
        </div>

        {/* Payment Method Selector */}
        <div>
          <div className="text-sm font-bold text-[#1C1917] mb-2">Payment Method</div>
          <div className="grid grid-cols-3 gap-2.5">
            {PAYMENT_METHODS.map((m) => {
              const Icon = METHOD_ICONS[m.id];
              const active = paymentMethod === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setPaymentMethod(m.id)}
                  className={`py-2.5 px-2 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all duration-150 ${
                    active
                      ? 'bg-[#FBF5F1] border-[#6F442B] text-[#6F442B]'
                      : 'bg-[#F7F6F4] border-transparent text-[#78716C] hover:border-[#D6CEC5] hover:text-[#44403C]'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-[11px] font-semibold whitespace-nowrap">
                    {m.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Action Buttons */}
        <div className="flex items-center gap-2.5 pt-1">
          <button
            type="button"
            disabled={!items.length}
            onClick={handleClear}
            onBlur={() => setConfirmClear(false)}
            className={`px-3.5 py-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0 disabled:opacity-45 ${
              confirmClear
                ? 'bg-[#FEF2F2] border-[#FCA5A5] text-[#B91C1C]'
                : 'bg-white border-[#E2DFD9] text-[#57534E] hover:bg-[#FAF9F7]'
            }`}
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>{confirmClear ? 'Confirm clear' : 'Clear'}</span>
          </button>

          <button
            type="button"
            disabled={!items.length}
            onClick={onCheckout}
            className="flex-1 py-3 px-4 rounded-xl bg-[#6F442B] hover:bg-[#583420] active:scale-[0.99] text-white text-sm font-semibold transition-all duration-150 disabled:opacity-45 whitespace-nowrap"
          >
            Checkout & Print
          </button>
        </div>
      </div>
    </aside>
  );
}
