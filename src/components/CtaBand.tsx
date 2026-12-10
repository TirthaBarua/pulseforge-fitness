import { ArrowRight } from 'lucide-react';

export function CtaBand({ onBook }: { onBook: () => void }) {
  return (
    <section className="py-16 sm:py-20 pf-bg-surface border-b pf-border-line">
      <div className="max-w-3xl mx-auto px-4 text-center">
        <h2 className="font-display font-bold text-2xl sm:text-4xl leading-[1.1]">
          Your first 50 minutes are on us.
        </h2>
        <p className="pf-text-muted mt-4">No contract. No card needed. Takes about 45 seconds.</p>
        <button type="button" onClick={onBook} className="pf-btn-primary px-7 py-3.5 text-base min-h-[48px] mt-7">
          <span>Book Free Trial Session</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
}
