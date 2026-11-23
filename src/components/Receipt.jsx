import { peso, pad, formatOptionsSummary, PAYMENT_METHODS } from '../data.js';

export default function Receipt({ tx }) {
  const methodLabel =
    PAYMENT_METHODS.find((m) => m.id === tx.paymentMethod)?.label || 'Cash';

  return (
    <div className="bg-white border border-dashed border-[#D6CEC5] rounded-xl p-5 flex flex-col gap-1.5 text-sm text-[#1C1917]">
      <div className="text-center pb-1">
        <h4 className="font-[family-name:var(--font-serif)] text-lg font-bold text-[#6F442B]">
          Overflow Cafe
        </h4>
        <p className="text-xs text-[#78716C] tabular-nums mt-0.5">
          Order #{pad(tx.id)} · {new Date(tx.date).toLocaleString()}
        </p>
        <p className="text-xs text-[#78716C] mt-0.5">Paid via {methodLabel}</p>
      </div>

      <hr className="border-0 border-t border-dashed border-[#D6CEC5] my-1.5" />

      <div className="flex flex-col gap-2">
        {tx.items.map((i) => {
          const summary = formatOptionsSummary(i);
          return (
            <div key={i.lineKey || i.id} className="flex flex-col gap-0.5">
              <div className="flex justify-between items-baseline gap-3">
                <span className="font-medium">
                  {i.qty} × {i.name}
                </span>
                <span className="tabular-nums font-medium shrink-0">
                  {peso(i.qty * i.price)}
                </span>
              </div>
              {summary && (
                <span className="text-xs text-[#78716C] pl-4">{summary}</span>
              )}
              {i.note && (
                <span className="text-xs text-[#6F442B] italic pl-4">
                  Note: {i.note}
                </span>
              )}
            </div>
          );
        })}
      </div>

      <hr className="border-0 border-t border-dashed border-[#D6CEC5] my-1.5" />

      <div className="flex justify-between text-[#57534E]">
        <span>Items</span>
        <span className="tabular-nums">{tx.qty}</span>
      </div>
      <div className="flex justify-between text-[#57534E]">
        <span>Subtotal</span>
        <span className="tabular-nums">{peso(tx.subtotal)}</span>
      </div>
      {tx.disc > 0 && (
        <div className="flex justify-between text-[#6F442B]">
          <span>Discount</span>
          <span className="tabular-nums">−{peso(tx.disc)}</span>
        </div>
      )}
      <div className="flex justify-between font-bold text-base pt-1.5 mt-1 border-t border-dashed border-[#D6CEC5]">
        <span>Total</span>
        <span className="tabular-nums">{peso(tx.total)}</span>
      </div>
      {tx.cash != null && (
        <>
          <div className="flex justify-between text-[#57534E] text-xs pt-1">
            <span>Cash Received</span>
            <span className="tabular-nums">{peso(tx.cash)}</span>
          </div>
          <div className="flex justify-between text-[#57534E] text-xs">
            <span>Change</span>
            <span className="tabular-nums">{peso(tx.change)}</span>
          </div>
        </>
      )}
    </div>
  );
}
