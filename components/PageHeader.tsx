export function PageHeader({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <section className="bg-coffee-950 px-6 pb-16 pt-36 text-cream">
      <div className="mx-auto max-w-7xl">
        <p className="mb-4 text-sm font-bold uppercase tracking-[.28em] text-gold">{eyebrow}</p>
        <h1 className="max-w-4xl font-display text-5xl font-bold leading-none md:text-7xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-cream/70">{text}</p>
      </div>
    </section>
  );
}
