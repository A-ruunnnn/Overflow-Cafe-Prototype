import { useState } from 'react';
import { CheckCircle2, Printer, Banknote, CreditCard, Wallet } from 'lucide-react';
import { peso, PAYMENT_METHODS } from '../data.js';
import Receipt from './Receipt.jsx';

export default function CheckoutModal({
  total,
  paymentMethod,
  onConfirm,
  onClose,
  onNewOrder,
  completed,
}) {
  const [cash, setCash] = useState('');
  const isCash = paymentMethod === 'cash';
  const received = parseFloat(cash);
  const valid = isCash ? !isNaN(received) && received >= total : true;
  const change = isCash && valid ? received - total : 0;

  const methodLabel =
    PAYMENT_METHODS.find((m) => m.id === paymentMethod)?.label || 'Cash';

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1C1917]/50 backdrop-blur-[2px] flex items-center justify-center p-4 print-overlay"
      onClick={completed ? undefined : onClose}
    >
      <div
        className="bg-white border border-[#ECEAE6] rounded-2xl p-6 w-full max-w-md max-h-[92vh] overflow-y-auto shadow-2xl print-modal"
        onClick={(e) => e.stopPropagation()}
      >
        {completed ? (
          <div className="flex flex-col gap-4">
            <div className="no-print flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#EEF6EC] text-[#2F6B2D] text-sm font-semibold">
              <CheckCircle2 className="w-4 h-4" />
              <span>Payment successful</span>
            </div>

            <Receipt tx={completed} />

            <div className="no-print flex items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => window.print()}
                className="flex-1 py-2.5 px-4 rounded-xl border border-[#E2DFD9] bg-white hover:bg-[#FAF9F7] text-[#44403C] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <Printer className="w-4 h-4" />
                <span>Print</span>
              </button>
              <button
                type="button"
                onClick={onNewOrder}
                className="flex-1 py-2.5 px-4 rounded-xl bg-[#6F442B] hover:bg-[#583420] text-white text-sm font-semibold transition-colors"
              >
                Start new order
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-[#1C1917]">Checkout</h3>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6F442B]">
                {paymentMethod === 'cash' && <Banknote className="w-4 h-4" />}
                {paymentMethod === 'debit' && <CreditCard className="w-4 h-4" />}
                {paymentMethod === 'ewallet' && <Wallet className="w-4 h-4" />}
                {methodLabel}
              </span>
            </div>

            <div className="flex justify-between items-baseline py-3 px-4 rounded-xl bg-[#F8F7F5] border border-[#ECEAE6]">
              <span className="text-sm font-medium text-[#57534E]">Amount due</span>
              <strong className="text-2xl font-bold text-[#1C1917] tabular-nums">
                {peso(total)}
              </strong>
            </div>

            {isCash ? (
              <>
                <label className="flex flex-col gap-1.5">
                  <span className="text-sm font-semibold text-[#1C1917]">
                    Cash received
                  </span>
                  <input
                    autoFocus
                    type="number"
                    min="0"
                    step="0.01"
                    value={cash}
                    placeholder="0.00"
                    onChange={(e) => setCash(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xl font-semibold tabular-nums rounded-xl border border-[#D6CEC5] bg-white text-[#1C1917] focus:outline-none focus:border-[#6F442B]"
                  />
                </label>

                <div className="flex flex-wrap gap-2">
                  {[Math.ceil(total), 200, 500, 1000]
                    .filter((v, i, a) => v >= total && a.indexOf(v) === i)
                    .map((v) => (
                      <button
                        key={v}
                        type="button"
                        onClick={() => setCash(String(v))}
                        className="px-3 py-1.5 rounded-lg border border-[#E2DFD9] bg-[#FAF9F7] hover:border-[#6F442B] text-xs font-semibold text-[#44403C] tabular-nums transition-colors"
                      >
                        {peso(v)}
                      </button>
                    ))}
                </div>

                <div className="flex justify-between items-baseline pt-2 border-t border-[#ECEAE6]">
                  <span className="text-sm font-medium text-[#57534E]">Change</span>
                  <strong className="text-xl font-bold text-[#6F442B] tabular-nums">
                    {peso(change)}
                  </strong>
                </div>

                {cash !== '' && !valid && (
                  <p className="text-xs font-medium text-[#B91C1C]">
                    Cash received is less than the total.
                  </p>
                )}
              </>
            ) : (
              <p className="text-sm text-[#57534E] leading-relaxed">
                Confirm payment of <strong className="text-[#1C1917] tabular-nums">{peso(total)}</strong> via{' '}
                <strong className="text-[#1C1917]">{methodLabel}</strong> to complete this order and generate the receipt.
              </p>
            )}

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-2.5 px-4 rounded-xl border border-[#E2DFD9] bg-white hover:bg-[#FAF9F7] text-[#44403C] text-sm font-semibold transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={!valid}
                onClick={() => onConfirm(isCash ? received : null)}
                className="flex-1 py-2.5 px-4 rounded-xl bg-[#6F442B] hover:bg-[#583420] text-white text-sm font-semibold disabled:opacity-45 transition-colors"
              >
                Confirm payment
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
