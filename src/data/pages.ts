export type Page = 'home' | 'programs' | 'pricing' | 'about' | 'book';

export const PAGES: { id: Page; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'programs', label: 'Programs' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'about', label: 'About' },
  { id: 'book', label: 'Book Trial' },
];

// Which page each in-page section lives on, so any old section link still lands correctly.
export const SECTION_PAGE: Record<string, Page> = {
  top: 'home', story: 'home', faq: 'pricing', planner: 'programs', studio: 'programs',
  schedule: 'programs', stories: 'about', about: 'about', pricing: 'pricing', booking: 'book',
};
