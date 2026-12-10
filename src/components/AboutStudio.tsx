import { ShieldCheck, Users, HeartPulse } from 'lucide-react';

const PILLARS = [
  { icon: Users, title: 'Never more than 14 per coach', text: 'Every member is seen, corrected and counted. Nobody gets lost in the crowd.' },
  { icon: HeartPulse, title: 'Strength you can see', text: 'Live heart-rate data on the wall shows your effort in real time, so progress is never a guess.' },
  { icon: ShieldCheck, title: 'Straight with you', text: 'Prices are public, plans are month-to-month, and your first session is free.' },
];

export function AboutStudio() {
  return (
    <section id="about" className="py-16 sm:py-24 pf-bg-canvas border-b pf-border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold tracking-wider pf-text-accent mb-2">About PulseForge</p>
        <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl leading-[1.08] max-w-3xl">
          Built for everyday athletes, not ego lifters.
        </h1>
        <p className="pf-text-muted text-base sm:text-lg max-w-2xl mt-5 leading-relaxed">
          PulseForge joins coached barbell strength with live heart-rate tracking, in a room small enough
          that your coach knows your name. Here is what we promise, and what our members say about it.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
          {PILLARS.map(({ icon: Icon, title, text }) => (
            <div key={title} className="pf-bg-surface border pf-border-line rounded-2xl p-7">
              <Icon className="w-6 h-6 pf-text-accent mb-4" aria-hidden="true" />
              <h2 className="font-display font-bold text-lg mb-2">{title}</h2>
              <p className="pf-text-muted text-sm leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
