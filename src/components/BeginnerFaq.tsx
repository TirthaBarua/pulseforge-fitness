import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { BEGINNER_FAQS } from '../data/studioData';

export function BeginnerFaq() {
  const [openId, setOpenId] = useState<string | null>(BEGINNER_FAQS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="py-16 sm:py-24 pf-bg-canvas border-b pf-border-line">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="pf-reveal mb-8">
          <p className="text-xs font-semibold tracking-wider pf-text-accent mb-2">
            FAQ
          </p>
          <h2 className="font-display font-bold text-2xl sm:text-3xl leading-[1.15] text-[#FAFAFA]">
            Quick answers before Day One.
          </h2>
        </div>

        <div className="pf-reveal divide-y divide-[var(--pf-border)] border-y pf-border-line">
          {BEGINNER_FAQS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`panel-${item.id}`}
                  onClick={() => toggleItem(item.id)}
                  className="w-full py-5 text-left flex items-center justify-between gap-6 group cursor-pointer"
                >
                  <span
                    className={`font-display font-semibold text-base sm:text-lg transition-colors ${
                      isOpen
                        ? 'pf-text-accent-bright'
                        : 'text-[#FAFAFA] group-hover:text-white'
                    }`}
                  >
                    {item.question}
                  </span>

                  <span
                    className={`shrink-0 w-8 h-8 rounded-lg border flex items-center justify-center transition-colors ${
                      isOpen
                        ? 'pf-bg-accent pf-border-accent text-white'
                        : 'pf-bg-surface pf-border-line pf-text-muted group-hover:text-[#FAFAFA]'
                    }`}
                    aria-hidden="true"
                  >
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>

                <div
                  id={`panel-${item.id}`}
                  role="region"
                  className={`pf-accordion-panel ${isOpen ? 'is-open' : ''}`}
                >
                  <div className="pf-accordion-inner">
                    <p className="pb-5 pr-10 text-sm pf-text-muted leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
