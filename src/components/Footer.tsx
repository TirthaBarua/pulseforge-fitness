import { PulseHexLogo } from './PulseLogo';
import { Page, PAGES } from '../data/pages';

interface FooterProps {
  onNavigate: (page: Page) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="pf-bg-canvas border-t pf-border-line pb-20 lg:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b pf-border-line">
          <div className="flex items-center gap-3">
            <PulseHexLogo className="w-8 h-8" gradientId="pf-footer-logo" animated />
            <div>
              <span className="font-display font-bold text-base text-[#FAFAFA] block leading-none">
                PulseForge Fitness Studio
              </span>
              <span className="text-xs pf-text-muted mt-1 block">
                740 Foundry District Blvd, Suite 110 · (555) 234-8910
              </span>
            </div>
          </div>
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm pf-text-muted">
            {PAGES.map((p) => (
              <button key={p.id} type="button" onClick={() => onNavigate(p.id)} className="hover:text-[#FAFAFA] transition-colors cursor-pointer min-h-[44px]">
                {p.label}
              </button>
            ))}
          </nav>
        </div>
        <div className="pt-6 flex flex-col sm:flex-row items-start justify-between gap-4 text-xs text-[#A1A1AA]">
          <p className="max-w-3xl leading-relaxed">
            <strong className="text-[#FAFAFA]">Health, Medical &amp; Membership Disclaimer.</strong> Group
            training involves physical exertion. Talk to your doctor before starting a new exercise
            program, especially if you have a heart, joint or blood-pressure condition, are pregnant, or
            have not exercised in a long time. Heart-rate readings are for training guidance only and are
            not a medical device or diagnosis. First-time guests complete a short digital health waiver at
            check-in. Memberships are month-to-month and can be paused or cancelled any time before your
            next billing date. Results vary by person.
          </p>
          <span className="shrink-0">© 2026 PulseForge Fitness LLC</span>
        </div>
      </div>
    </footer>
  );
}
