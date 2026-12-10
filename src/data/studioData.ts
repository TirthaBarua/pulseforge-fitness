export type StudioTrack = 'men' | 'women';
export type BillingCycle = 'monthly' | 'yearly';

export const STUDIO_IMAGES = {
  hero: '/src/assets/images/hero_pulseforge_studio_1796837824811.jpg',
  storySomeday: '/src/assets/images/story_someday_pause_1796837825304.jpg',
  storyFirstDay: '/src/assets/images/story_first_session_1796837825653.jpg',
  storyRhythm: '/src/assets/images/story_weekly_rhythm_1796837826840.jpg',
  studioLounge: '/src/assets/images/studio_floor_clean_1796842822261.jpg',
  memberSarah: '/src/assets/images/member_story_sarah_1796839532208.jpg',
  memberDavid: '/src/assets/images/member_story_david_1796839535567.jpg',
  memberPriya: '/src/assets/images/member_story_priya_1796839533646.jpg',
  memberMarcus: '/src/assets/images/member_story_marcus_1796839535617.jpg',
  memberElena: '/src/assets/images/member_story_elena_1796839536172.jpg',
} as const;

export interface TrackThemeProfile {
  id: StudioTrack;
  label: string;
  shortLabel: string;
  heroKicker: string;
  heroHeadlineLead: string;
  heroHeadlineAccent: string;
  heroSubtitle: string;
}

export const TRACK_THEMES: Record<StudioTrack, TrackThemeProfile> = {
  men: {
    id: 'men',
    label: "Men's Strength & Power",
    shortLabel: "Men's Track",
    heroKicker: 'Compound Strength · Metabolic Power · 50 Min',
    heroHeadlineLead: 'Stop Waiting for Monday.',
    heroHeadlineAccent: 'Build Real Strength Weekly.',
    heroSubtitle:
      'Coached barbell strength and conditioning built to turn someday into a weekly studio habit.',
  },
  women: {
    id: 'women',
    label: "Women's Sculpt & Conditioning",
    shortLabel: "Women's Track",
    heroKicker: 'Glute & Core Sculpt · Low-Impact Pulse · 50 Min',
    heroHeadlineLead: 'Stop Waiting for Monday.',
    heroHeadlineAccent: 'Step Into Your Strongest Rhythm.',
    heroSubtitle:
      'Welcoming small-group sculpt and conditioning built to turn someday into a weekly studio habit.',
  },
};

export interface HeroZone {
  id: 'strength' | 'ignite' | 'sprint';
  label: string;
  bpm: number;
  pct: number;
  afterburn: number;
  speedSec: string;
  focusMen: string;
  focusWomen: string;
}

export const HERO_ZONES: HeroZone[] = [
  {
    id: 'strength',
    label: 'Zone 3 · Strength',
    bpm: 142,
    pct: 74,
    afterburn: 430,
    speedSec: '3.2s',
    focusMen: 'Trap-bar deadlifts, bench & rows',
    focusWomen: 'Hip thrusts, goblet squats & tone',
  },
  {
    id: 'ignite',
    label: 'Zone 4 · Ignite',
    bpm: 164,
    pct: 86,
    afterburn: 540,
    speedSec: '2.3s',
    focusMen: 'Runner sprints, sleds & kettlebells',
    focusWomen: 'Low-impact SkiErg, rower & flows',
  },
  {
    id: 'sprint',
    label: 'Zone 5 · Peak',
    bpm: 179,
    pct: 93,
    afterburn: 620,
    speedSec: '1.65s',
    focusMen: 'Short athletic finisher intervals',
    focusWomen: 'High-energy tempo surges',
  },
];

export interface StoryChapter {
  id: string;
  step: string;
  timeframe: string;
  title: string;
  thought: string;
  caption: string;
  image: string;
  imageAlt: string;
  imageCropClass?: string;
  energyScore: number;
  weeklyMinutes: number;
  streakDays: number;
  restingBpm: number;
}

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'someday',
    step: '01',
    timeframe: 'Day 0 · Someday',
    title: 'Shoes by the door. Zero sessions.',
    thought: '“I will start next Monday.”',
    caption: 'You do not need to be fit before walking in.',
    image: STUDIO_IMAGES.storySomeday,
    imageAlt: 'Person sitting on a couch looking at athletic sneakers and a packed gym bag',
    energyScore: 34,
    weeklyMinutes: 0,
    streakDays: 0,
    restingBpm: 76,
  },
  {
    id: 'first-day',
    step: '02',
    timeframe: 'Day 1 · First 50 Min',
    title: 'Walk in. We guide every rep.',
    thought: '“I did it—zero judgment.”',
    caption: 'Your coach scales every lift in a 14-person studio.',
    image: STUDIO_IMAGES.storyFirstDay,
    imageAlt: 'Friendly studio coach guiding a smiling beginner through a kettlebell lift',
    imageCropClass: 'scale-[1.09]',
    energyScore: 68,
    weeklyMinutes: 50,
    streakDays: 1,
    restingBpm: 74,
  },
  {
    id: 'weekly-rhythm',
    step: '03',
    timeframe: 'Week 2 · Rhythm',
    title: 'Three days a week feels natural.',
    thought: '“My afternoon slump vanished.”',
    caption: 'Reserved stations keep you showing up on busy days.',
    image: STUDIO_IMAGES.storyRhythm,
    imageAlt: 'Small group of athletes rowing and lifting in sync inside the studio',
    energyScore: 84,
    weeklyMinutes: 150,
    streakDays: 14,
    restingBpm: 69,
  },
  {
    id: 'every-week',
    step: '04',
    timeframe: 'Day 30+ · Habit',
    title: 'Your favorite hour of the week.',
    thought: '“Showing up is automatic now.”',
    caption: 'Consistent strength, stamina, and calm recovery.',
    image: STUDIO_IMAGES.studioLounge,
    imageAlt: 'Crisp architectural view of PulseForge barbell racks and oak recovery lounge',
    energyScore: 95,
    weeklyMinutes: 250,
    streakDays: 30,
    restingBpm: 64,
  },
];

export type FrequencyOption = 2 | 3 | 5 | 7;
export type ExperienceLevel = 'beginner' | 'returning' | 'ready';
export type TimeWindow = 'morning' | 'midday' | 'evening';

export interface DayPlan {
  day: string;
  short: string;
  session: string;
  exercises: string;
  duration: string;
  category: 'primary' | 'secondary' | 'hybrid' | 'recovery' | 'rest';
  active: boolean;
}

export function buildStarterWeekPlan(
  frequency: FrequencyOption,
  level: ExperienceLevel,
  track: StudioTrack
): {
  days: DayPlan[];
  monthlySessions: number;
  monthlyMinutes: number;
  projectedKcal: number;
  summaryTitle: string;
  coachNote: string;
  defaultFirstFormat: string;
} {
  const isWomen = track === 'women';

  const primaryClass = isWomen ? 'Sculpt & Strength' : 'Forge Barbell';
  const primaryExA = isWomen ? 'Hip Thrusts · Squat' : 'Deadlift · Row';
  const primaryExB = isWomen ? 'RDLs · Press' : 'Squat · Press';
  const secondaryClass = isWomen ? 'Pulse Glow' : 'Pulse Power';
  const secondaryEx = isWomen ? 'SkiErg · KB Flow' : 'Sled · Sprints';
  const hybridClass = isWomen ? 'Core & Mobility' : 'Hybrid Engine';
  const hybridEx = isWomen ? 'Core · Glutes' : 'Carries · Row';

  const templates: Record<FrequencyOption, DayPlan[]> = {
    2: [
      { day: 'Monday', short: 'Mon', session: primaryClass, exercises: primaryExA, duration: '50m', category: 'primary', active: true },
      { day: 'Tuesday', short: 'Tue', session: 'Rest', exercises: 'Light walk', duration: '—', category: 'rest', active: false },
      { day: 'Wednesday', short: 'Wed', session: 'Rest', exercises: 'Recharge', duration: '—', category: 'rest', active: false },
      { day: 'Thursday', short: 'Thu', session: secondaryClass, exercises: secondaryEx, duration: '50m', category: 'secondary', active: true },
      { day: 'Friday', short: 'Fri', session: 'Rest', exercises: 'Recovery', duration: '—', category: 'rest', active: false },
      { day: 'Saturday', short: 'Sat', session: 'Recovery', exercises: 'Stretch', duration: '20m', category: 'recovery', active: false },
      { day: 'Sunday', short: 'Sun', session: 'Rest', exercises: 'Reset', duration: '—', category: 'rest', active: false },
    ],
    3: [
      { day: 'Monday', short: 'Mon', session: primaryClass, exercises: primaryExA, duration: '50m', category: 'primary', active: true },
      { day: 'Tuesday', short: 'Tue', session: 'Rest', exercises: 'Steps', duration: '—', category: 'rest', active: false },
      { day: 'Wednesday', short: 'Wed', session: secondaryClass, exercises: secondaryEx, duration: '50m', category: 'secondary', active: true },
      { day: 'Thursday', short: 'Thu', session: 'Rest', exercises: 'Mobility', duration: '—', category: 'rest', active: false },
      { day: 'Friday', short: 'Fri', session: primaryClass, exercises: primaryExB, duration: '50m', category: 'primary', active: true },
      { day: 'Saturday', short: 'Sat', session: 'Recovery', exercises: 'Walk', duration: '25m', category: 'recovery', active: false },
      { day: 'Sunday', short: 'Sun', session: 'Rest', exercises: 'Reset', duration: '—', category: 'rest', active: false },
    ],
    5: [
      { day: 'Monday', short: 'Mon', session: primaryClass, exercises: primaryExA, duration: '50m', category: 'primary', active: true },
      { day: 'Tuesday', short: 'Tue', session: secondaryClass, exercises: secondaryEx, duration: '50m', category: 'secondary', active: true },
      { day: 'Wednesday', short: 'Wed', session: primaryClass, exercises: primaryExB, duration: '50m', category: 'primary', active: true },
      { day: 'Thursday', short: 'Thu', session: secondaryClass, exercises: secondaryEx, duration: '50m', category: 'secondary', active: true },
      { day: 'Friday', short: 'Fri', session: 'Rest', exercises: 'Recovery', duration: '—', category: 'rest', active: false },
      { day: 'Saturday', short: 'Sat', session: hybridClass, exercises: hybridEx, duration: '55m', category: 'hybrid', active: true },
      { day: 'Sunday', short: 'Sun', session: 'Rest', exercises: 'Reset', duration: '—', category: 'rest', active: false },
    ],
    7: [
      { day: 'Monday', short: 'Mon', session: primaryClass, exercises: primaryExA, duration: '50m', category: 'primary', active: true },
      { day: 'Tuesday', short: 'Tue', session: secondaryClass, exercises: secondaryEx, duration: '50m', category: 'secondary', active: true },
      { day: 'Wednesday', short: 'Wed', session: primaryClass, exercises: primaryExB, duration: '50m', category: 'primary', active: true },
      { day: 'Thursday', short: 'Thu', session: 'Recovery', exercises: 'Stretch & Core', duration: '35m', category: 'recovery', active: true },
      { day: 'Friday', short: 'Fri', session: primaryClass, exercises: primaryExA, duration: '50m', category: 'primary', active: true },
      { day: 'Saturday', short: 'Sat', session: hybridClass, exercises: hybridEx, duration: '55m', category: 'hybrid', active: true },
      { day: 'Sunday', short: 'Sun', session: 'Recovery', exercises: 'Mobility', duration: '35m', category: 'recovery', active: true },
    ],
  };

  const days = templates[frequency];
  const studioCount = days.filter((d) => d.active).length;
  const kcalPerSession = level === 'beginner' ? 430 : level === 'returning' ? 500 : 570;

  const summaryMap: Record<FrequencyOption, string> = {
    2: 'Ease-In Starter',
    3: 'Habit Sweet Spot',
    5: 'High Momentum',
    7: 'Daily Ritual',
  };

  const coachNotes: Record<ExperienceLevel, string> = {
    beginner: isWomen
      ? 'Start with light dumbbells and banded progressions—zero intimidation, coached rep by rep.'
      : 'Start with comfortable barbell & kettlebell loads—form comes first before adding weight.',
    returning: isWomen
      ? 'Gradual 14-day rebuild targeting glutes, posture, and core stamina without joint overload.'
      : 'Smart 2-week ramp to restore compound strength and engine without heavy soreness.',
    ready: isWomen
      ? 'Progressive hip-thrust & RDL loads paired with Zone 4–5 conditioning blocks.'
      : 'Progressive barbell overload paired with full Zone 4–5 power intervals.',
  };

  return {
    days,
    monthlySessions: studioCount * 4,
    monthlyMinutes: studioCount * 4 * 50,
    projectedKcal: studioCount * 4 * kcalPerSession,
    summaryTitle: summaryMap[frequency],
    coachNote: coachNotes[level],
    defaultFirstFormat: primaryClass,
  };
}

export interface StudioFormat {
  id: string;
  name: string;
  days: string;
  duration: string;
  accentVar: string;
  exercises: string[];
}

export const TRACK_STUDIO_FORMATS: Record<StudioTrack, StudioFormat[]> = {
  men: [
    {
      id: 'forge-barbell',
      name: 'Forge Barbell',
      days: 'Mon · Wed · Fri',
      duration: '50 min',
      accentVar: 'var(--pf-flame)',
      exercises: ['Trap-Bar Deadlifts & Squats', 'Incline Press & Rows', 'Farmer Carries & Core'],
    },
    {
      id: 'pulse-power',
      name: 'Pulse Power HIIT',
      days: 'Tue · Thu',
      duration: '50 min',
      accentVar: 'var(--pf-crimson)',
      exercises: ['Heavy Sleds & Sprints', 'SkiErg & Rower Blocks', 'Kettlebell Swings'],
    },
    {
      id: 'athletic-hybrid',
      name: 'Hybrid Engine',
      days: 'Sat · Sun',
      duration: '55 min',
      accentVar: 'var(--pf-violet)',
      exercises: ['Sandbag Cleans & Lunges', 'Assault Runner Splits', 'Hip & Shoulder Reset'],
    },
  ],
  women: [
    {
      id: 'sculpt-strength',
      name: 'Sculpt & Strength',
      days: 'Mon · Wed · Fri',
      duration: '50 min',
      accentVar: 'var(--pf-flame)',
      exercises: ['Hip Thrusts & RDLs', 'Goblet Squats & Lunges', 'Shoulder & Cable Tone'],
    },
    {
      id: 'pulse-glow',
      name: 'Pulse Glow HIIT',
      days: 'Tue · Thu',
      duration: '50 min',
      accentVar: 'var(--pf-crimson)',
      exercises: ['Concept2 Rower & SkiErg', 'Kettlebell Flows', 'Low-Impact Tempo Burn'],
    },
    {
      id: 'core-mobility',
      name: 'Core & Mobility',
      days: 'Sat · Sun',
      duration: '55 min',
      accentVar: 'var(--pf-violet)',
      exercises: ['Deep Core Conditioning', 'Banded Glute Stability', 'Full-Body Stretch Flow'],
    },
  ],
};

export interface StudioAmenity {
  id: string;
  title: string;
  metric: string;
  summary: string;
}

export const STUDIO_AMENITIES: StudioAmenity[] = [
  {
    id: 'cap',
    title: '14-Station Cap',
    metric: '1:14 Ratio',
    summary: 'Your own reserved rack and erg—zero waiting.',
  },
  {
    id: 'ekg',
    title: 'Heart-Rate Wall',
    metric: 'Live BPM',
    summary: 'Loaner band guides your personal effort zone.',
  },
  {
    id: 'onboarding',
    title: 'Coach Onboarding',
    metric: '10 Min Free',
    summary: 'Quick weight and movement setup before class.',
  },
  {
    id: 'lounge',
    title: 'Recovery Bar',
    metric: 'Post-Class',
    summary: 'Chilled eucalyptus towels and filtered water.',
  },
];

export interface ScheduleSlot {
  id: string;
  dayGroup: 'mwf' | 'tuthu' | 'weekend';
  time: string;
  formatMen: string;
  formatWomen: string;
  coach: string;
  filled: number;
  capacity: number;
}

export const WEEKLY_SCHEDULE: ScheduleSlot[] = [
  { id: 'mwf-1', dayGroup: 'mwf', time: '06:00 AM', formatMen: 'Forge Barbell', formatWomen: 'Sculpt & Strength', coach: 'Marcus Vance', filled: 11, capacity: 14 },
  { id: 'mwf-2', dayGroup: 'mwf', time: '07:15 AM', formatMen: 'Forge Barbell', formatWomen: 'Sculpt & Strength', coach: 'Elena Rostova', filled: 10, capacity: 14 },
  { id: 'mwf-3', dayGroup: 'mwf', time: '12:00 PM', formatMen: 'Forge Barbell', formatWomen: 'Sculpt & Strength', coach: 'Devon Brooks', filled: 8, capacity: 14 },
  { id: 'mwf-4', dayGroup: 'mwf', time: '05:30 PM', formatMen: 'Forge Barbell', formatWomen: 'Sculpt & Strength', coach: 'Elena Rostova', filled: 12, capacity: 14 },
  { id: 'mwf-5', dayGroup: 'mwf', time: '06:45 PM', formatMen: 'Forge Barbell', formatWomen: 'Sculpt & Strength', coach: 'Marcus Vance', filled: 9, capacity: 14 },

  { id: 'tt-1', dayGroup: 'tuthu', time: '06:00 AM', formatMen: 'Pulse Power HIIT', formatWomen: 'Pulse Glow HIIT', coach: 'Elena Rostova', filled: 10, capacity: 14 },
  { id: 'tt-2', dayGroup: 'tuthu', time: '07:15 AM', formatMen: 'Pulse Power HIIT', formatWomen: 'Pulse Glow HIIT', coach: 'Elena Rostova', filled: 11, capacity: 14 },
  { id: 'tt-3', dayGroup: 'tuthu', time: '12:00 PM', formatMen: 'Pulse Power HIIT', formatWomen: 'Pulse Glow HIIT', coach: 'Marcus Vance', filled: 7, capacity: 14 },
  { id: 'tt-4', dayGroup: 'tuthu', time: '05:30 PM', formatMen: 'Pulse Power HIIT', formatWomen: 'Pulse Glow HIIT', coach: 'Marcus Vance', filled: 12, capacity: 14 },
  { id: 'tt-5', dayGroup: 'tuthu', time: '06:45 PM', formatMen: 'Pulse Power HIIT', formatWomen: 'Pulse Glow HIIT', coach: 'Devon Brooks', filled: 9, capacity: 14 },

  { id: 'wk-1', dayGroup: 'weekend', time: '08:30 AM', formatMen: 'Hybrid Engine', formatWomen: 'Core & Mobility', coach: 'Marcus & Elena', filled: 11, capacity: 14 },
  { id: 'wk-2', dayGroup: 'weekend', time: '10:00 AM', formatMen: 'Hybrid Engine', formatWomen: 'Core & Mobility', coach: 'Marcus & Elena', filled: 12, capacity: 14 },
  { id: 'wk-3', dayGroup: 'weekend', time: '11:30 AM', formatMen: 'Hybrid Engine', formatWomen: 'Core & Mobility', coach: 'Devon Brooks', filled: 8, capacity: 14 },
];

export interface MemberStoryCard {
  id: string;
  name: string;
  profession: string;
  age: number;
  serviceTime: string;
  track: StudioTrack;
  portrait: string;
  shortQuote: string;
  beforeState: string;
  todayOutcome: string;
  fullStory: string;
  storyDuration: string;
}

export const MEMBER_STORY_CARDS: MemberStoryCard[] = [
  {
    id: 'sarah-morales',
    name: 'Sarah Morales',
    profession: 'Product Manager',
    age: 34,
    serviceTime: '8 months',
    track: 'women',
    portrait: STUDIO_IMAGES.memberSarah,
    shortQuote: '...stopped putting it off every Monday',
    beforeState: 'Zero workouts for 3 years',
    todayOutcome: '3x/week Sculpt habit · -14 lbs',
    fullStory:
      'My sneakers sat by the door for almost a year. On Day 1, Elena guided every move before class started. Two weeks later, 6:45 PM became the best part of my day.',
    storyDuration: '1:18',
  },
  {
    id: 'david-kim',
    name: 'David Kim',
    profession: 'Software Architect',
    age: 38,
    serviceTime: '11 months',
    track: 'men',
    portrait: STUDIO_IMAGES.memberDavid,
    shortQuote: '...built a 4-day rhythm that sticks',
    beforeState: 'Skipped big-box gym for months',
    todayOutcome: '4 sessions/week · +65 lb deadlift',
    fullStory:
      'Big gyms overwhelmed me. Here my rack is waiting, the 50-minute clock keeps me locked in, and live heart-rate tracking makes every session count.',
    storyDuration: '1:32',
  },
  {
    id: 'priya-thakur',
    name: 'Priya Thakur',
    profession: 'Pediatric Nurse',
    age: 29,
    serviceTime: '6 months',
    track: 'women',
    portrait: STUDIO_IMAGES.memberPriya,
    shortQuote: '...my knee pain vanished in four weeks',
    beforeState: 'Afraid of squats & high impact',
    todayOutcome: 'Pain-free legs · All-day energy',
    fullStory:
      'Coach Devon tailored my first month with low-impact ergs and tempo squats. My legs feel stronger now than they did in college.',
    storyDuration: '1:05',
  },
  {
    id: 'marcus-bennett',
    name: 'Marcus Bennett',
    profession: 'High School Teacher',
    age: 42,
    serviceTime: '1 yr 2 mos',
    track: 'men',
    portrait: STUDIO_IMAGES.memberMarcus,
    shortQuote: '...best hour of my entire weekday',
    beforeState: 'Low energy · Thought 42 was too late',
    todayOutcome: '14-month streak · -12 bpm resting HR',
    fullStory:
      'I started with two days a week. Coaches celebrated showing up more than heavy numbers—now I train four mornings a week.',
    storyDuration: '1:44',
  },
  {
    id: 'elena-alvarez',
    name: 'Elena Alvarez',
    profession: 'UX & Brand Designer',
    age: 31,
    serviceTime: '5 months',
    track: 'women',
    portrait: STUDIO_IMAGES.memberElena,
    shortQuote: '...felt welcomed from the first minute',
    beforeState: 'Worked from home · Zero routine',
    todayOutcome: '5x/week strength & mobility rhythm',
    fullStory:
      'Walking into a studio alone used to make me nervous. PulseForge feels calm, inviting, and genuinely supportive from minute one.',
    storyDuration: '1:12',
  },
];

export const YEARLY_DISCOUNT_RATE = 0.2;

export interface PricingTier {
  id: 'starter' | 'unlimited' | 'founders';
  name: string;
  monthlyPrice: number;
  cadence: string;
  featured?: boolean;
  specialTag?: string;
  perksMen: string[];
  perksWomen: string[];
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'starter',
    name: 'Starter Pulse',
    monthlyPrice: 119,
    cadence: '8 classes / mo',
    perksMen: [
      '8 coached classes / month',
      'Loaner heart-rate band',
      '$0 initiation · pause anytime',
    ],
    perksWomen: [
      '8 coached classes / month',
      'Loaner heart-rate band',
      '$0 initiation · pause anytime',
    ],
  },
  {
    id: 'unlimited',
    name: 'Unlimited Forge',
    monthlyPrice: 169,
    cadence: 'Unlimited / mo',
    featured: true,
    perksMen: [
      'Unlimited Barbell, HIIT & Hybrid',
      'Personal heart-rate sensor',
      'Monthly InBody scan + 2 guest passes',
    ],
    perksWomen: [
      'Unlimited Sculpt, Glow & Mobility',
      'Personal heart-rate sensor',
      'Monthly InBody scan + 2 guest passes',
    ],
  },
  {
    id: 'founders',
    name: 'Founders Performance',
    monthlyPrice: 219,
    cadence: 'Unlimited + 1-on-1',
    specialTag: 'Special 1-on-1 Rate',
    perksMen: [
      'Everything in Unlimited Pulse',
      '2x monthly private 1-on-1 coaching',
      'Custom strength & nutrition roadmap',
    ],
    perksWomen: [
      'Everything in Unlimited Pulse',
      '2x monthly private 1-on-1 coaching',
      'Custom sculpt & nutrition roadmap',
    ],
  },
];

export interface BeginnerFaqItem {
  id: string;
  question: string;
  answer: string;
}

export const BEGINNER_FAQS: BeginnerFaqItem[] = [
  {
    id: 'faq-1',
    question: "I haven't worked out in a long time—will I keep up?",
    answer:
      'Yes. Over 65% of our members start from zero. Coaches scale every weight and pace to your level in a small 14-person room.',
  },
  {
    id: 'faq-2',
    question: 'What happens during my Free Trial Session?',
    answer:
      'Arrive 10 minutes early for a quick coach intro and free heart-rate band setup, then enjoy a 50-minute guided class with zero pressure.',
  },
  {
    id: 'faq-3',
    question: 'How many days a week should I start with?',
    answer:
      'Start with 2 or 3 days per week to build momentum without burnout. You can step up to 5 days or daily mix anytime.',
  },
  {
    id: 'faq-4',
    question: 'Can I cancel or switch between Monthly and Yearly?',
    answer:
      'Yes. Monthly plans cancel with 7 days’ notice and $0 fees, and Yearly subscriptions save 20% every month with travel pauses included.',
  },
];

export interface SavedTrialPass {
  passId: string;
  name: string;
  email: string;
  phone: string;
  track: StudioTrack;
  format: string;
  timeWindow: string;
  weeklyTarget: string;
  selectedPlanSummary: string;
  stationNumber: number;
  createdAt: string;
}
