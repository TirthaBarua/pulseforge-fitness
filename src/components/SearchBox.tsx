import { useEffect, useRef, useState } from 'react';
import { Search, X, ArrowUpRight } from 'lucide-react';
import { searchSite } from '../data/searchIndex';

interface SearchBoxProps {
  onSelect: (sectionId: string) => void;
}

export function SearchBox({ onSelect }: SearchBoxProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const results = searchSite(query);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const choose = (section: string) => {
    setOpen(false);
    setQuery('');
    onSelect(section);
  };

  return (
    <>
      <button
        type="button"
        aria-label="Search the site"
        onClick={() => setOpen(true)}
        className="w-11 h-11 rounded-lg pf-bg-surface border pf-border-line flex items-center justify-center text-[#FAFAFA] hover:border-[var(--pf-flame)] transition-colors cursor-pointer"
      >
        <Search className="w-5 h-5" />
      </button>

      {open && (
        <div className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm px-4 pt-[12vh]" onClick={() => setOpen(false)}>
          <div
            role="dialog"
            aria-label="Search"
            className="max-w-xl mx-auto pf-bg-surface border pf-border-line rounded-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-4 border-b pf-border-line">
              <Search className="w-5 h-5 pf-text-muted shrink-0" aria-hidden="true" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && results[0]) choose(results[0].section);
                }}
                placeholder="Search classes, pricing, coaches, FAQs"
                aria-label="Search the site"
                className="flex-1 bg-transparent py-4 text-base text-[#FAFAFA] placeholder:text-[#71717A] focus:outline-none"
              />
              <button type="button" aria-label="Close search" onClick={() => setOpen(false)} className="w-11 h-11 flex items-center justify-center pf-text-muted hover:text-[#FAFAFA] cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <ul className="max-h-[50vh] overflow-y-auto">
              {results.map((r) => (
                <li key={r.title}>
                  <button
                    type="button"
                    onClick={() => choose(r.section)}
                    className="w-full flex items-center justify-between gap-4 px-4 py-3 min-h-[52px] text-left hover:bg-[var(--pf-surface-elevated)] transition-colors cursor-pointer"
                  >
                    <span className="text-sm text-[#FAFAFA]">{r.title}</span>
                    <span className="flex items-center gap-1 text-xs pf-text-muted shrink-0">
                      {r.hint}
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </button>
                </li>
              ))}
              {query && results.length === 0 && (
                <li className="px-4 py-6 text-sm pf-text-muted">No matches. Try "price", "beginner" or "schedule".</li>
              )}
              {!query && <li className="px-4 py-6 text-sm pf-text-muted">Type to search. Try "price", "beginner" or "schedule".</li>}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
