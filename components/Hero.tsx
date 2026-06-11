'use client';

import { motion } from 'framer-motion';
import { ArrowRight, BadgeCheck, Globe2, ShoppingBag } from 'lucide-react';

export function Hero() {
  return (
    <section id="top" className="hero-photo relative min-h-[92vh] overflow-hidden px-5 pt-32 sm:px-6">
      <div className="absolute inset-0 bg-gradient-to-r from-coffee-950/92 via-coffee-900/58 to-coffee-950/20" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-coffee-950 to-transparent" />
      <div className="relative mx-auto flex max-w-7xl flex-col justify-end pb-12 pt-20 md:min-h-[88vh] md:pb-16">
        <div className="max-w-5xl">
          <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="mb-5 text-xs font-extrabold uppercase tracking-[.24em] text-gold">
            Traceable Ugandan coffee • Retail & export supply
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .08 }} className="brand-hero font-display text-4xl font-bold leading-tight text-cream sm:text-5xl md:text-6xl lg:text-7xl">
            Premium Ugandan Coffee From Farm to Global Market
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .16 }} className="mt-7 max-w-3xl text-lg font-semibold leading-8 text-cream/88 md:text-xl">
            Buy freshly roasted Kaawa Mpologoma coffee or source export-ready Robusta and Arabica backed by farmer networks, traceability, and buyer documentation.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .24 }} className="mt-9 flex flex-wrap gap-3">
            <a href="/shop" className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-4 font-extrabold text-coffee-950 shadow-premium transition hover:-translate-y-0.5 hover:bg-cream"><ShoppingBag size={18} /> Shop Coffee</a>
            <a href="/green-coffee" className="inline-flex items-center gap-2 rounded-full border border-cream/45 bg-cream/10 px-7 py-4 font-extrabold text-cream backdrop-blur transition hover:border-gold hover:text-gold"><Globe2 size={18} /> Source Green Coffee</a>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .32 }} className="mt-14 grid max-w-5xl gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ['17,000+', 'organized farmers'],
            ['1,200 MT', 'annual aggregation'],
            ['Fairtrade', 'certification signal'],
            ['EUDR', 'compliance readiness']
          ].map(([value, label]) => (
            <div key={label} className="rounded-2xl border border-cream/15 bg-coffee-950/45 px-5 py-4 backdrop-blur-md">
              <div className="mb-2 flex items-center gap-2 text-gold"><BadgeCheck size={17} /><span className="text-xs font-bold uppercase tracking-[.18em]">Trusted</span></div>
              <p className="font-display text-4xl font-semibold text-cream">{value}</p>
              <p className="text-sm text-cream/70">{label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
