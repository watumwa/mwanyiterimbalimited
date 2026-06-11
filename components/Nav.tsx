'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Facebook, Instagram, Linkedin, Mail, Menu, Phone, Search, ShieldCheck, ShoppingCart, X, Youtube, type LucideIcon } from 'lucide-react';

type NavLink = { label: string; href: string; items?: [string, string, string?][]; mega?: boolean };

const socials = [
  { label: 'Facebook', href: '#', Icon: Facebook },
  { label: 'Instagram', href: '#', Icon: Instagram },
  { label: 'X', href: '#', text: 'X' },
  { label: 'LinkedIn', href: '#', Icon: Linkedin },
  { label: 'YouTube', href: '#', Icon: Youtube }
];

function SocialIcon({ Icon, text, size }: { Icon?: LucideIcon; text?: string; size: number }) {
  return Icon ? <Icon size={size} /> : <span className="text-xs font-black">{text}</span>;
}

const links: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about', items: [['Our Story', '/about'], ['Team', '/team'], ['Partners', '/partners']] },
  { label: 'Shop', href: '/shop' },
  { label: 'Green Coffee', href: '/green-coffee' },
  { label: 'Impact', href: '/impact' },
  { label: 'Resources', href: '/certifications', items: [['Certifications', '/certifications'], ['Markets', '/markets'], ['Gallery', '/gallery'], ['News', '/blog']] },
  { label: 'Contact', href: '/contact' }
];

const disabledNavClass = 'inline-flex min-h-11 cursor-not-allowed items-center gap-1 rounded-full px-3 text-sm font-bold text-coffee-800/35';
const disabledIconButtonClass = 'hidden h-10 w-10 cursor-not-allowed place-items-center rounded-full border border-coffee-950/10 text-coffee-700/35 sm:grid';
const disabledWideIconButtonClass = 'hidden h-10 min-w-12 cursor-not-allowed place-items-center rounded-full border border-coffee-950/10 px-2 text-coffee-700/35 sm:grid';
const disabledCtaClass = 'hidden cursor-not-allowed rounded-full bg-gold/45 px-5 py-3 text-sm font-extrabold text-coffee-950/45 sm:inline-flex';

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <motion.header initial={{ y: -28, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="fixed left-0 right-0 top-0 z-40">
      <div className="bg-coffee-950 px-5 text-cream">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 py-2 text-xs font-semibold">
          <div className="flex min-w-0 items-center gap-4 overflow-hidden">
            <span className="hidden items-center gap-2 sm:inline-flex"><Phone size={14} /> +256 xxx xxx xxx</span>
            <a href="mailto:sales@mwanyiterimba.co.ug" className="inline-flex min-w-0 items-center gap-2 transition hover:text-gold"><Mail size={14} /> <span className="truncate">sales@mwanyiterimba.co.ug</span></a>
          </div>
          <div className="hidden shrink-0 items-center gap-5 md:flex">
            <span className="inline-flex items-center gap-2 text-gold"><ShieldCheck size={14} /> Fairtrade Certified</span>
            <span className="text-cream/85">EUDR Compliant</span>
            <div className="h-4 w-px bg-cream/25" />
            <div className="flex items-center gap-3">
              {socials.map((social) => (
                <a key={social.label} href={social.href} aria-label={social.label} className="grid h-7 w-7 place-items-center rounded-full border border-cream/15 text-cream/85 transition hover:border-gold hover:text-gold">
                  <SocialIcon Icon={'Icon' in social ? social.Icon : undefined} text={'text' in social ? social.text : undefined} size={14} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <nav className="border-b border-coffee-950/10 bg-cream/95 px-5 text-coffee-950 shadow-[0_14px_45px_rgba(23,42,85,.12)] backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 py-4">
          <a href="/" className="flex min-w-[190px] items-center gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-coffee-950 text-sm font-black text-cream ring-2 ring-gold/25">MT</span>
            <span className="min-w-0 leading-none">
              <span className="block font-display text-2xl font-bold leading-none tracking-wide">Mwanyi Terimba</span>
              <span className="mt-1 block text-[10px] font-bold uppercase tracking-[.18em] text-coffee-700">Coffee & Export Company</span>
            </span>
          </a>

          <div className="hidden flex-1 items-center justify-center gap-1 lg:flex">
            {links.map((link) => {
              const isHome = link.href === '/';

              return (
                <div key={link.href} className="group relative">
                  {isHome ? (
                    <a href={link.href} className="inline-flex min-h-11 items-center gap-1 rounded-full px-3 text-sm font-bold text-coffee-800 transition hover:bg-coffee-950 hover:text-cream">
                      {link.label}{link.items ? <ChevronDown size={14} /> : null}
                    </a>
                  ) : (
                    <button type="button" aria-disabled="true" className={disabledNavClass}>
                      {link.label}{link.items ? <ChevronDown size={14} /> : null}
                    </button>
                  )}
                  {isHome && link.items ? (
                  <div className="invisible absolute left-0 top-full z-50 w-72 pt-3 opacity-0 transition group-hover:visible group-hover:opacity-100">
                    <div className="grid gap-1 rounded-2xl border border-coffee-950/10 bg-cream p-3 shadow-premium">
                      {link.items.map(([label, href, text]) => (
                        <a key={href} href={href} className="rounded-xl p-4 transition hover:bg-white">
                          <span className="block font-display text-2xl font-semibold leading-tight text-coffee-950">{label}</span>
                          {text && <span className="mt-2 block text-xs leading-5 text-coffee-700">{text}</span>}
                        </a>
                      ))}
                    </div>
                  </div>
                ) : null}
                </div>
              );
            })}
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button type="button" aria-disabled="true" aria-label="Search products disabled" className={disabledIconButtonClass}><Search size={16} /></button>
            <button type="button" aria-disabled="true" aria-label="View cart disabled" className={disabledWideIconButtonClass}><span className="inline-flex items-center gap-1"><ShoppingCart size={16} /><span className="text-xs font-bold">0</span></span></button>
            <button type="button" aria-disabled="true" className={disabledCtaClass}>Get a Quote</button>
            <button onClick={() => setOpen(true)} className="grid h-10 w-10 place-items-center rounded-full border border-coffee-950/10 lg:hidden" aria-label="Open menu"><Menu size={20} /></button>
          </div>
        </div>
      </nav>

      {open ? (
        <div className="fixed inset-0 z-50 bg-coffee-950/70 backdrop-blur-sm lg:hidden">
          <div className="ml-auto flex h-full w-[86%] max-w-sm flex-col bg-cream p-6 text-coffee-950 shadow-premium">
            <div className="mb-8 flex items-center justify-between">
              <p className="font-display text-3xl font-bold">Mwanyi Terimba</p>
              <button onClick={() => setOpen(false)} className="grid h-10 w-10 place-items-center rounded-full bg-white" aria-label="Close menu"><X size={20} /></button>
            </div>
            <div className="grid gap-2">
              {links.map((link) => (
                link.href === '/' ? (
                  <a onClick={() => setOpen(false)} key={link.href} href={link.href} className="rounded-2xl bg-white px-5 py-4 font-bold shadow-sm">{link.label}</a>
                ) : (
                  <button type="button" aria-disabled="true" key={link.href} className="cursor-not-allowed rounded-2xl bg-white/70 px-5 py-4 text-left font-bold text-coffee-950/35 shadow-sm">{link.label}</button>
                )
              ))}
            </div>
            <div className="mt-6 rounded-2xl bg-white p-4">
              <p className="mb-3 text-xs font-black uppercase tracking-[.18em] text-coffee-500">Follow us</p>
              <div className="flex flex-wrap gap-2">
                {socials.map((social) => (
                  <a key={social.label} href={social.href} aria-label={social.label} className="grid h-10 w-10 place-items-center rounded-full border border-coffee-950/10 bg-white text-coffee-950">
                    <SocialIcon Icon={'Icon' in social ? social.Icon : undefined} text={'text' in social ? social.text : undefined} size={17} />
                  </a>
                ))}
              </div>
            </div>
            <div className="mt-auto grid gap-3 pt-8">
              <button type="button" aria-disabled="true" className="cursor-not-allowed rounded-full border border-coffee-950/15 px-5 py-4 text-center font-extrabold text-coffee-950/35">Shop Coffee</button>
              <button type="button" aria-disabled="true" className="cursor-not-allowed rounded-full bg-gold/45 px-5 py-4 text-center font-extrabold text-coffee-950/45">Request Quote</button>
            </div>
          </div>
        </div>
      ) : null}
    </motion.header>
  );
}
