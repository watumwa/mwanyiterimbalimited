export function SectionTitle({ eyebrow, title, text, tone = 'light' }: { eyebrow: string; title: string; text: string; tone?: 'light' | 'dark' }) {
  const dark = tone === 'dark';

  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      <p className={`mb-3 text-sm font-semibold uppercase tracking-[.28em] ${dark ? 'text-coffee-700' : 'text-gold'}`}>{eyebrow}</p>
      <h2 className={`font-display text-4xl font-semibold leading-tight md:text-6xl ${dark ? 'text-coffee-950' : 'text-cream'}`}>{title}</h2>
      <p className={`mt-5 text-lg leading-8 ${dark ? 'text-coffee-700' : 'text-cream/70'}`}>{text}</p>
    </div>
  );
}
