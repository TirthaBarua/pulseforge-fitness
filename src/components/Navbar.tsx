import { useEffect, useState } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { PulseHexLogo } from './PulseLogo';
import { Page, PAGES } from '../data/pages';
import { SearchBox } from './SearchBox';

// The booking page is reached through the orange button, so it is not repeated in the menu.
const NAV_PAGES = PAGES.filter((item) => item.id !== 'book');

interface NavbarProps {
  hasSavedPass: boolean;
  onJumpToSection: (sectionId: string) => void;
  page: Page;
  onNavigate: (page: Page) => void;
}



export function Navbar({ hasSavedPass, onJumpToSection, page, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (id: Page) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-200 ${
        scrolled
          ? 'pf-bg-canvas/92 backdrop-blur-md border-b pf-border-line'
          : 'pf-bg-canvas/70 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 group"
        >
          <PulseHexLogo
            className="w-8 h-8 transition-transform duration-200 group-hover:scale-105"
            gradientId="pf-nav-logo"
            animated
          />
          <span className="font-display font-bold text-lg tracking-tight text-[#FAFAFA] whitespace-nowrap shrink-0">
            PulseForge
          </span>
        </a>

        {/* Zone 2: 5 Clean Single-Line Nav Links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          {NAV_PAGES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className={`pf-nav-link text-sm font-medium cursor-pointer ${
                page === item.id
                  ? 'text-[#FAFAFA] is-active'
                  : 'pf-text-muted hover:text-[#FAFAFA]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Drawer Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <SearchBox onSelect={onJumpToSection} />
          <button
            type="button"
            onClick={() => onJumpToSection('booking')}
            className="pf-btn-primary px-4 sm:px-5 py-2.5 text-xs sm:text-sm min-h-[40px]"
          >
            <span>{hasSavedPass ? 'View Trial Pass' : 'Book Free Trial Session'}</span>
            <ArrowRight className="w-4 h-4 hidden sm:inline" />
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden w-11 h-11 rounded-lg pf-bg-surface border pf-border-line flex items-center justify-center text-[#FAFAFA] hover:border-[var(--pf-flame)] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden pf-bg-surface border-b pf-border-line px-4 py-4 space-y-1">
          {NAV_PAGES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className="w-full text-left px-3 py-3 rounded-lg text-sm font-semibold text-[#FAFAFA] hover:bg-[var(--pf-surface-elevated)] transition-colors"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
