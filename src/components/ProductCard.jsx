import { useState } from 'react';
import { Flame, Snowflake } from 'lucide-react';
import { peso, defaultOptionsFor, unitPriceFor } from '../data.js';
import ProductIllustration from './ProductIllustration.jsx';

export default function ProductCard({ product, onAdd }) {
  const [options, setOptions] = useState(() => defaultOptionsFor(product));
  const isCoffee = product.category === 'Coffee';
  const currentPrice = onAdd ? unitPriceFor(product, options) : product.price;

  const setOpt = (key, val) => setOptions((prev) => ({ ...prev, [key]: val }));

  const circleBtn = (active, disabled = false) =>
    `w-9 h-9 rounded-full text-xs font-semibold tabular-nums flex items-center justify-center transition-colors duration-150 border ${
      disabled
        ? 'bg-[#F6F5F3] border-[#ECEAE6] text-[#B8B2AA] opacity-55 cursor-not-allowed'
        : active
          ? 'bg-[#FBF5F1] border-[#6F442B] text-[#6F442B]'
          : 'bg-[#F6F5F3] border-transparent text-[#57534E] hover:border-[#D6CEC5]'
    }`;

  const pillSegBtn = (active) =>
    `px-3 h-9 rounded-full text-xs font-semibold flex items-center justify-center transition-colors duration-150 border whitespace-nowrap shrink-0 ${
      active
        ? 'bg-[#FBF5F1] border-[#6F442B] text-[#6F442B]'
        : 'bg-[#F6F5F3] border-transparent text-[#57534E] hover:border-[#D6CEC5]'
    }`;

  return (
    <article className="bg-white border border-[#ECEAE6] rounded-2xl p-5 shadow-[0_2px_10px_rgba(24,18,14,0.03)] flex flex-col justify-between gap-4 transition-shadow duration-150 hover:shadow-[0_6px_20px_rgba(24,18,14,0.06)]">
      {/* Top Row: Image + Metadata */}
      <div className="flex gap-4 items-start">
        <ProductIllustration
          id={product.id}
          mood={isCoffee ? options.mood : 'Hot'}
          className="w-26 h-26"
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-[17px] font-semibold text-[#1C1917] leading-snug">
              {product.name}
            </h3>
            {!onAdd && (
              <span className="text-xs font-medium text-[#78716C] shrink-0">
                {product.category}
              </span>
            )}
          </div>
          <p className="mt-1 text-[13px] text-[#78716C] leading-relaxed line-clamp-2">
            {product.description}
          </p>
          <div className="mt-2.5 flex items-baseline gap-2">
            <span className="text-[17px] font-bold text-[#1C1917] tabular-nums">
              {peso(currentPrice)}
            </span>
            {onAdd && isCoffee && options.size !== 'S' && (
              <span className="text-xs text-[#78716C]">Size {options.size}</span>
            )}
          </div>
        </div>
      </div>

      {/* Interactive Customization Controls (only on POS menu) */}
      {onAdd && (
        <>
          {isCoffee ? (
            <div className="grid grid-cols-2 gap-x-4 gap-y-3 pt-1">
              {/* Mood */}
              <div>
                <div className="text-[12px] font-semibold text-[#1C1917] mb-1.5">Mood</div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Hot"
                    aria-pressed={options.mood === 'Hot'}
                    onClick={() => setOpt('mood', 'Hot')}
                    className={`w-9 h-9 rounded-full flex items-center justify-center border transition-colors duration-150 ${
                      options.mood === 'Hot'
                        ? 'bg-[#FFF5EE] border-[#D96B27] text-[#D96B27]'
                        : 'bg-[#F6F5F3] border-transparent text-[#78716C] hover:border-[#D6CEC5]'
                    }`}
                  >
                    <Flame className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Iced"
                    aria-pressed={options.mood === 'Iced'}
                    onClick={() => setOpt('mood', 'Iced')}
                    className={`w-9 h-9 rounded-full flex items-center justify-center border transition-colors duration-150 ${
                      options.mood === 'Iced'
                        ? 'bg-[#EFF7FC] border-[#3282B8] text-[#3282B8]'
                        : 'bg-[#F6F5F3] border-transparent text-[#78716C] hover:border-[#D6CEC5]'
                    }`}
                  >
                    <Snowflake className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Size */}
              <div>
                <div className="text-[12px] font-semibold text-[#1C1917] mb-1.5">Size</div>
                <div className="flex items-center gap-2">
                  {['S', 'M', 'L'].map((s) => (
                    <button
                      key={s}
                      type="button"
                      aria-pressed={options.size === s}
                      onClick={() => setOpt('size', s)}
                      className={circleBtn(options.size === s)}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sugar */}
              <div>
                <div className="text-[12px] font-semibold text-[#1C1917] mb-1.5">Sugar</div>
                <div className="flex items-center gap-2">
                  {['30%', '50%', '70%'].map((pct) => (
                    <button
                      key={pct}
                      type="button"
                      aria-pressed={options.sugar === pct}
                      onClick={() => setOpt('sugar', pct)}
                      className={circleBtn(options.sugar === pct)}
                    >
                      {pct}
                    </button>
                  ))}
                </div>
              </div>

              {/* Ice */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[12px] font-semibold text-[#1C1917]">Ice</span>
                  {options.mood === 'Hot' && (
                    <span className="text-[11px] text-[#8C857E]">Iced only</span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  {['30%', '50%', '70%'].map((pct) => (
                    <button
                      key={pct}
                      type="button"
                      disabled={options.mood === 'Hot'}
                      aria-pressed={options.mood === 'Iced' && options.ice === pct}
                      onClick={() => setOpt('ice', pct)}
                      className={circleBtn(
                        options.mood === 'Iced' && options.ice === pct,
                        options.mood === 'Hot'
                      )}
                    >
                      {pct}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-x-4 gap-y-3 pt-1">
              <div>
                <div className="text-[12px] font-semibold text-[#1C1917] mb-1.5">Serving</div>
                <div className="flex items-center gap-2">
                  {['Warmed', 'Fresh'].map((val) => (
                    <button
                      key={val}
                      type="button"
                      aria-pressed={options.serving === val}
                      onClick={() => setOpt('serving', val)}
                      className={pillSegBtn(options.serving === val)}
                    >
                      {val}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <div className="text-[12px] font-semibold text-[#1C1917] mb-1.5">Prep</div>
                <div className="flex items-center gap-2">
                  {['Whole', 'Sliced'].map((val) => (
                    <button
                      key={val}
                      type="button"
                      aria-pressed={options.prep === val}
                      onClick={() => setOpt('prep', val)}
                      className={pillSegBtn(options.prep === val)}
                    >
                      {val}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={() => onAdd(product, options)}
            className="w-full py-2.5 px-4 rounded-xl bg-[#6F442B] hover:bg-[#583420] active:scale-[0.99] text-white text-sm font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6F442B]"
          >
            Add to Billing
          </button>
        </>
      )}
    </article>
  );
}
