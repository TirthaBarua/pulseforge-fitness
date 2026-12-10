import { BEGINNER_FAQS, PRICING_TIERS, TRACK_STUDIO_FORMATS, WEEKLY_SCHEDULE } from './studioData';

export interface SearchEntry {
  title: string;
  hint: string;
  section: string; // id understood by jumpToSection in App.tsx
  keywords: string;
}

const TOPICS: SearchEntry[] = [
  { title: 'Book a free trial session', hint: 'Book Trial', section: 'booking', keywords: 'book trial free reserve form sign up join' },
  { title: 'Class timetable', hint: 'Programs', section: 'schedule', keywords: 'schedule times timetable classes morning evening midday hours' },
  { title: 'Starter week planner', hint: 'Programs', section: 'planner', keywords: 'plan week beginner starter planner' },
  { title: 'Training programs', hint: 'Programs', section: 'studio', keywords: 'programs formats strength hiit workouts studio facilities' },
  { title: 'Plans and pricing', hint: 'Pricing', section: 'pricing', keywords: 'price pricing cost plans monthly yearly annual discount fee contract cancel' },
  { title: 'Frequently asked questions', hint: 'Pricing', section: 'faq', keywords: 'faq questions help beginner injury' },
  { title: 'Member stories', hint: 'About', section: 'stories', keywords: 'reviews testimonials results transformations members' },
  { title: 'About PulseForge', hint: 'About', section: 'about', keywords: 'about studio philosophy coaches team' },
  { title: 'How PulseForge works', hint: 'Home', section: 'story', keywords: 'method steps story how it works heart rate telemetry' },
  { title: 'Address, phone and health notice', hint: 'Footer', section: 'booking', keywords: 'address location phone contact disclaimer medical doctor waiver' },
];

const formats: SearchEntry[] = Object.values(TRACK_STUDIO_FORMATS)
  .flat()
  .map((f) => ({ title: f.name, hint: `Programs · ${f.days}`, section: 'studio', keywords: `${f.name} ${f.exercises.join(' ')}` }));

const coaches: SearchEntry[] = [...new Set(WEEKLY_SCHEDULE.map((s) => s.coach))].map((c) => ({
  title: `Coach ${c}`, hint: 'Programs · Timetable', section: 'schedule', keywords: `${c} coach trainer`,
}));

const plans: SearchEntry[] = PRICING_TIERS.map((t) => ({
  title: `${t.name} · $${t.monthlyPrice}/mo`, hint: 'Pricing', section: 'pricing', keywords: `${t.name} ${t.cadence} price`,
}));

const faqs: SearchEntry[] = BEGINNER_FAQS.map((f) => ({
  title: f.question, hint: 'FAQ', section: 'faq', keywords: f.answer,
}));

const seen = new Set<string>();
export const SEARCH_INDEX: SearchEntry[] = [...TOPICS, ...plans, ...formats, ...coaches, ...faqs].filter((e) => {
  if (seen.has(e.title)) return false;
  seen.add(e.title);
  return true;
});

export function searchSite(query: string): SearchEntry[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return SEARCH_INDEX
    .map((e) => {
      const title = e.title.toLowerCase();
      const all = `${title} ${e.keywords.toLowerCase()}`;
      if (!words.every((w) => all.includes(w))) return null;
      return { e, score: words.filter((w) => title.includes(w)).length };
    })
    .filter((x): x is { e: SearchEntry; score: number } => x !== null)
    .sort((a, b) => b.score - a.score)
    .slice(0, 6)
    .map((x) => x.e);
}
