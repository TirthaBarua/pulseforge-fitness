import { useState } from 'react';
import { ArrowRight, Check, Gift, Sparkles } from 'lucide-react';
import {
  BillingCycle,
  PRICING_TIERS,
  StudioTrack,
  YEARLY_DISCOUNT_RATE,
} from '../data/studioData';
import { AnimatedNumber } from './PulseLogo';

interface PricingAndProofProps {
  track: StudioTrack;
  onCheckoutPlan: (summary: {
    tierName: string;
    billingCycle: BillingCycle;
    monthlyEffective: number;
    yearlySavings: number;
  }) => void;
}

export function PricingAndProof({ track, onCheckoutPlan }: PricingAndProofProps) {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('monthly');
  const isYearly = billingCycle === 'yearly';
  const discountPct = Math.round(YEARLY_DISCOUNT_RATE * 100);
  const bestTier = PRICING_TIERS.find((t) => t.featured) ?? PRICING_TIERS[0];

  const getEffectiveMonthly = (monthlyBase: number) =>
    billingCycle === 'yearly'
      ? Math.round(monthlyBase * (1 - YEARLY_DISCOUNT_RATE))
      : monthlyBase;

  const getAnnualSavings = (monthlyBase: number) => {
    const discountedMonthly = Math.round(monthlyBase * (1 - YEARLY_DISCOUNT_RATE));
    return (monthlyBase - discountedMonthly) * 12;
  };

  const bestTierSavings = getAnnualSavings(bestTier.monthlyPrice);

  return (
    <section id="pricing" className="py-16 sm:py-24 pf-bg-surface border-b pf-border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Monthly / Yearly toggle */}
        <div className="pf-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-6">
          <div>
            <p className="text-xs font-semibold tracking-wider pf-text-accent mb-2">
              {isYearly ? `Yearly Membership · Save ${discountPct}%` : 'Month-to-Month Pricing'}
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-[2.2rem] leading-[1.12] text-[#FAFAFA]">
              Simple plans. No joining fee.
            </h2>
          </div>

          <div
            role="group"
            aria-label="Choose billing cycle"
            className="relative inline-grid grid-cols-2 p-1 rounded-xl pf-bg-canvas border pf-border-line self-start lg:self-auto w-full sm:w-auto"
          >
            <span
              aria-hidden="true"
              className="absolute top-1 bottom-1 left-1 rounded-lg transition-transform duration-300 ease-out pointer-events-none"
              style={{
                width: 'calc(50% - 4px)',
                transform: isYearly ? 'translateX(100%)' : 'translateX(0%)',
                background: 'var(--pf-gradient)',
              }}
            />
            <button
              type="button"
              aria-pressed={!isYearly}
              onClick={() => setBillingCycle('monthly')}
              className={`relative z-10 min-h-[44px] px-6 rounded-lg font-display font-semibold text-sm cursor-pointer transition-colors ${
                !isYearly ? 'text-white' : 'pf-text-muted hover:text-[#FAFAFA]'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              aria-pressed={isYearly}
              onClick={() => setBillingCycle('yearly')}
              className={`relative z-10 min-h-[44px] px-5 rounded-lg font-display font-semibold text-sm cursor-pointer transition-colors inline-flex items-center justify-center gap-2 ${
                isYearly ? 'text-white' : 'pf-text-muted hover:text-[#FAFAFA]'
              }`}
            >
              <span>Yearly</span>
              <span
                className={`font-mono-num text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                  isYearly ? 'bg-white/20 text-white' : 'pf-bg-accent text-white'
                }`}
              >
                -{discountPct}%
              </span>
            </button>
          </div>
        </div>

        {/* Yearly offer banner */}
        <div
          className={`rounded-xl border px-4 py-3 mb-8 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-sm transition-colors ${
            isYearly ? 'pf-border-accent pf-bg-canvas' : 'pf-border-line pf-bg-canvas'
          }`}
          aria-live="polite"
        >
          {isYearly ? (
            <>
              <span className="inline-flex items-center gap-2 font-display font-semibold pf-text-accent-bright">
                <Gift className="w-4 h-4 shrink-0" aria-hidden="true" />
                Yearly offer unlocked
              </span>
              <span className="text-[#E4E4E7]">
                Save {discountPct}% every month — that is ${bestTierSavings} back in your pocket
                on {bestTier.name}. Travel pauses included.
              </span>
            </>
          ) : (
            <>
              <span className="inline-flex items-center gap-2 font-display font-semibold pf-text-accent-bright">
                <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
                Go yearly, save {discountPct}%
              </span>
              <span className="pf-text-muted">
                Switch to Yearly and keep up to ${getAnnualSavings(PRICING_TIERS[PRICING_TIERS.length - 1].monthlyPrice)} a
                year — plus travel pauses included.
              </span>
              <button
                type="button"
                onClick={() => setBillingCycle('yearly')}
                className="sm:ml-auto text-left font-semibold pf-text-accent-bright hover:underline cursor-pointer min-h-[44px] sm:min-h-0"
              >
                See yearly prices →
              </button>
            </>
          )}
        </div>

        {/* 3 Minimal Pricing Cards ($119 / $169 / $219) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {PRICING_TIERS.map((tier, idx) => {
            const effectiveMonthly = getEffectiveMonthly(tier.monthlyPrice);
            const yearlySavings = getAnnualSavings(tier.monthlyPrice);
            const perks = track === 'women' ? tier.perksWomen : tier.perksMen;

            return (
              <div
                key={tier.id}
                style={{ ['--pf-delay' as string]: `${idx * 80}ms` }}
                className={`pf-reveal pf-spotlight-card rounded-2xl p-7 flex flex-col justify-between gap-7 border transition-colors ${
                  tier.featured
                    ? 'pf-bg-canvas pf-border-accent'
                    : 'pf-bg-canvas pf-border-line hover:border-white/20'
                }`}
              >
                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-2 text-xs mb-3">
                    <span
                      className={`font-semibold ${
                        tier.featured || tier.specialTag ? 'pf-text-accent-bright' : 'pf-text-muted'
                      }`}
                    >
                      {tier.name}
                    </span>
                    <span className="font-mono-num pf-text-muted">{tier.cadence}</span>
                  </div>
                  {isYearly && (
                    <span className="inline-block mb-3 font-mono-num text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full pf-bg-accent text-white">
                      Save {discountPct}% yearly
                    </span>
                  )}

                  <div className="flex items-baseline gap-2">
                    <span className="font-mono-num font-bold text-4xl text-[#FAFAFA]">
                      <AnimatedNumber value={effectiveMonthly} prefix="$" />
                    </span>
                    <span className="text-xs pf-text-muted">/ mo</span>
                    {billingCycle === 'yearly' && (
                      <span className="font-mono-num text-xs text-[#71717A] line-through ml-1">
                        ${tier.monthlyPrice}
                      </span>
                    )}
                  </div>

                  <div className="text-xs mt-1.5 font-mono-num">
                    {billingCycle === 'yearly' ? (
                      <span className="pf-text-accent-bright">
                        Save ${yearlySavings}/yr · billed ${effectiveMonthly * 12}/yr
                      </span>
                    ) : (
                      <span className="pf-text-muted">Per-month billing</span>
                    )}
                  </div>

                  {tier.specialTag && (
                    <p className="text-xs font-semibold pf-text-accent mt-2.5">
                      {tier.specialTag}
                    </p>
                  )}

                  <ul className="mt-6 pt-6 border-t pf-border-line space-y-3 text-sm text-[#E4E4E7]">
                    {perks.map((perk) => (
                      <li key={perk} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 pf-text-accent shrink-0 mt-0.5" />
                        <span>{perk}</span>
                      </li>
                    ))}
                    {isYearly && (
                      <li className="flex items-start gap-2.5 font-semibold pf-text-accent-bright">
                        <Gift className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>Travel pauses included</span>
                      </li>
                    )}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onCheckoutPlan({
                      tierName: tier.name,
                      billingCycle,
                      monthlyEffective: effectiveMonthly,
                      yearlySavings: billingCycle === 'yearly' ? yearlySavings : 0,
                    })
                  }
                  className={`relative z-10 w-full py-3.5 px-5 rounded-[10px] font-display font-semibold text-sm transition-colors inline-flex items-center justify-center gap-2 cursor-pointer min-h-[44px] ${
                    tier.featured
                      ? 'pf-btn-primary'
                      : 'pf-bg-elevated hover:bg-[var(--pf-flame)] border pf-border-line hover:border-[var(--pf-flame)] text-[#FAFAFA]'
                  }`}
                >
                  <span>Book Free Trial Session</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>

        <p className="pf-reveal mt-6 text-xs pf-text-muted leading-relaxed">
          Prices in USD. Monthly plans cancel with 7 days' notice and $0 fees. Yearly plans are
          billed once per year at the discounted rate shown. You can switch between Monthly and
          Yearly anytime.
        </p>
      </div>
    </section>
  );
}
