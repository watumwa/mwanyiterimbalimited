'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, ClipboardCheck, CreditCard, Eye, FileDown, Globe2, Heart, Leaf, Mail, MapPin, MessageCircle, PackageCheck, ShieldCheck, ShoppingCart, Smartphone, Sprout, Truck, Users } from 'lucide-react';
import { certifications, exportGrades, farmerSupport, galleryItems, impact, impactMetrics, journey, markets, partners, posts, products, shopFlow, stats, team } from '@/data/site';
import { SectionTitle } from './SectionTitle';

const fade = { initial: { opacity: 0, y: 28 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-80px' }, transition: { duration: .65 } };

const pageLinks = [
  ['Shop', '/shop', 'Retail coffee products, gift packs, cart-ready product cards, and payment support.'],
  ['Green Coffee', '/green-coffee', 'Export-grade Robusta and Arabica information for international buyers.'],
  ['Impact', '/impact', 'Farmer inclusion, productivity, income pathways, and value-chain outcomes.'],
  ['Farmers', '/farmers', 'Training, extension, market access, quality standards, and farmer support.'],
  ['Markets', '/markets', 'Export regions across Africa, Europe, the Middle East, and Asia.'],
  ['About', '/about', 'Company story, Emmwanyi Terimba initiative, leadership, and trust context.'],
  ['Sustainability', '/sustainability', 'Farmer empowerment, agroforestry, climate-smart agriculture, and EUDR readiness.'],
  ['Blog', '/blog', 'Coffee farming tips, export updates, company events, and sustainability stories.'],
  ['Gallery', '/gallery', 'Farms, processing, packaging, training, team activities, and events.'],
  ['Contact', '/contact', 'Inquiry form for retail orders, export quotations, and partnerships.'],
  ['Certifications', '/certifications', 'Fair Trade, EUDR, UNBS, GACC, and traceability documentation.'],
  ['Team', '/team', 'Board, executive, sales, finance, green coffee, project, and sustainability profiles.'],
  ['Partners', '/partners', 'Partnership summaries for Enabel, CBI, aBi, and future collaborators.']
];

export function Story() {
  return (
    <section id="about" className="bg-cream px-6 py-24 text-coffee-950">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.85fr_1.15fr]">
        <motion.div {...fade}>
          <p className="mb-4 text-sm font-bold uppercase tracking-[.25em] text-coffee-500">About MTL</p>
          <h2 className="font-display text-5xl font-semibold leading-tight md:text-7xl">A royal coffee story with global export ambition.</h2>
        </motion.div>
        <motion.div {...fade} className="space-y-6 text-lg leading-9 text-coffee-800">
          <p>Mwanyi Terimba Limited is a Buganda Kingdom-owned coffee exporting and value addition company established in 2020 as the commercial arm of the Emmwanyi Terimba initiative.</p>
          <p>The platform connects smallholder farmers, farmer groups, and cooperatives to reliable markets, extension support, traceability systems, retail consumers, and global buyers.</p>
          <div className="grid gap-4 sm:grid-cols-2">
            {['Mission: profitable, traceable coffee value chains', 'Vision: Ugandan coffee recognized in global markets'].map((item) => (
              <div key={item} className="border-l-4 border-forest bg-coffee-100 p-5 text-base font-semibold shadow-sm">{item}</div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function ProductPreview() {
  return (
    <section className="bg-coffee-900 px-6 py-24">
      <SectionTitle eyebrow="Our coffee" title="Green coffee, roasted coffee, and ground coffee in one platform." text="MTL serves both international green coffee buyers and retail customers looking for Kaawa Mpologoma." />
      <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
        {[
          ['Green Coffee', 'Robusta and Arabica grades for importers, roasters, and distributors.', '/green-coffee'],
          ['Roasted Coffee', 'Freshly roasted Kaawa Mpologoma for homes, offices, cafes, and retail shelves.', '/shop'],
          ['Ground Coffee', 'Convenient retail packs from 10g to 1000g for daily brewing and distribution.', '/shop']
        ].map(([title, text, href]) => (
          <motion.a key={title} href={href} {...fade} className="group border border-cream/15 bg-cream/[.05] p-7 transition hover:border-gold">
            <PackageCheck className="mb-8 text-gold" />
            <h3 className="font-display text-4xl font-semibold text-cream">{title}</h3>
            <p className="mt-4 min-h-20 leading-7 text-cream/65">{text}</p>
            <span className="mt-6 inline-flex items-center gap-2 font-semibold text-gold">View products <ArrowRight size={16} /></span>
          </motion.a>
        ))}
      </div>
    </section>
  );
}

export function CertificationStrip() {
  return (
    <section className="bg-cream px-6 py-14 text-coffee-950">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-3">
        {certifications.map((cert) => (
          <a key={cert} href="/certifications" className="inline-flex min-h-14 items-center gap-3 border border-coffee-950/10 bg-coffee-100 px-5 font-bold shadow-sm">
            <ShieldCheck size={18} className="text-forest" />
            {cert}
          </a>
        ))}
      </div>
    </section>
  );
}

export function Stats() {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-4">
        {stats.map((item) => (
          <motion.div key={item.label} {...fade} className="card-border bg-cream/[.05] p-7 backdrop-blur">
            <p className="font-display text-5xl font-semibold text-gold">{item.value}</p>
            <p className="mt-3 text-sm leading-6 text-cream/65">{item.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export function Journey() {
  return (
    <section id="journey" className="px-6 py-24">
      <SectionTitle eyebrow="Coffee journey" title="Farm to cup, with traceability at every handoff." text="A clear supply-chain story for customers who want origin and buyers who need dependable export documentation." />
      <div className="mx-auto flex max-w-7xl snap-x gap-4 overflow-x-auto pb-4">
        {journey.map((step, index) => (
          <motion.div key={step} {...fade} className="min-w-[240px] snap-center border border-cream/15 bg-gradient-to-br from-cream/[.08] to-cream/[.025] p-7">
            <p className="mb-8 text-sm text-gold">0{index + 1}</p>
            <h3 className="font-display text-4xl text-cream">{step}</h3>
            <ArrowRight className="mt-8 text-gold" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export function PageDirectory() {
  return (
    <section className="bg-cream px-6 py-24 text-coffee-950">
      <SectionTitle tone="dark" eyebrow="Website pages" title="Choose where you want to go." text="The home page introduces the full Mwanyi Terimba website, then each page gives visitors a focused path." />
      <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-3">
        {pageLinks.map(([title, href, text]) => (
          <motion.a key={href} href={href} {...fade} className="group border border-coffee-950/10 bg-coffee-100 p-6 shadow-sm transition hover:-translate-y-1 hover:border-gold">
            <p className="text-sm font-bold uppercase tracking-[.22em] text-forest">Page</p>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight">{title}</h2>
            <p className="mt-4 min-h-20 text-sm leading-6 text-coffee-700">{text}</p>
            <span className="mt-6 inline-flex items-center gap-2 font-semibold text-coffee-950 group-hover:text-gold">Open page <ArrowRight size={16} /></span>
          </motion.a>
        ))}
      </div>
    </section>
  );
}

export function Products() {
  const categories = ['All', 'Ground Coffee', 'Whole Beans', 'Gift Packs', 'Sampler Packs'];
  const [activeCategory, setActiveCategory] = useState('All');
  const visibleProducts = useMemo(() => activeCategory === 'All' ? products : products.filter((product) => product.category === activeCategory), [activeCategory]);
  const featured = products[0];

  return (
    <section id="shop" className="bg-cream text-coffee-950">
      <div className="px-6 py-24">
        <div className="mx-auto grid max-w-7xl gap-8 border-y border-coffee-950/15 py-14 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[.28em] text-forest">Shop Kaawa Mpologoma</p>
            <h2 className="max-w-4xl font-display text-5xl font-bold leading-none md:text-7xl">Crafted from Uganda&apos;s finest coffee-growing regions.</h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-coffee-700">Freshly roasted and packed for exceptional flavour, everyday brewing, gifting, and coffee lovers who want a proudly Ugandan cup.</p>
          </div>
            <a href="/shop" className="inline-flex items-center justify-center gap-2 bg-coffee-950 px-7 py-4 font-semibold text-cream">View All Products <ArrowRight size={18} /></a>
        </div>

        <div className="mx-auto mt-10 flex max-w-7xl gap-3 overflow-x-auto pb-2">
          {categories.map((category) => (
            <button key={category} onClick={() => setActiveCategory(category)} className={`shrink-0 border px-5 py-3 text-sm font-bold transition ${activeCategory === category ? 'border-coffee-950 bg-coffee-950 text-cream' : 'border-coffee-950/15 bg-coffee-100 text-coffee-800 hover:border-gold'}`}>
              {category}
            </button>
          ))}
        </div>
      </div>

      <section className="bg-coffee-900 px-6 py-24 text-cream">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
          <motion.div {...fade} className="relative min-h-[460px] overflow-hidden bg-gradient-to-br from-coffee-950 via-coffee-800 to-forest p-8">
            <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-coffee-950/70 to-transparent" />
            <div className="relative mx-auto flex h-[390px] max-w-sm items-center justify-center">
              <div className="h-80 w-56 bg-coffee-950 shadow-premium">
                <div className="h-24 bg-cream" />
                <div className="mx-auto -mt-12 grid h-20 w-20 place-items-center rounded-full bg-coffee-900 text-xs font-black text-gold">MTL</div>
                <div className="mt-8 px-8 text-center">
                  <p className="font-display text-3xl font-bold text-gold">Kaawa Mpologoma</p>
                  <div className="mt-8 h-8 bg-gold" />
                  <div className="mt-3 h-10 bg-coffee-950" />
                </div>
              </div>
            </div>
          </motion.div>
          <motion.div {...fade}>
            <p className="mb-4 text-sm font-bold uppercase tracking-[.28em] text-gold">Best seller</p>
            <h3 className="font-display text-5xl font-bold leading-tight md:text-7xl">{featured.name}</h3>
            <p className="mt-6 max-w-xl text-lg leading-8 text-cream/75">{featured.notes}</p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {featured.features.map((feature) => (
                <p key={feature} className="flex items-center gap-3 text-cream/85"><Check className="text-gold" size={18} />{feature}</p>
              ))}
            </div>
            <p className="mt-8 text-3xl font-bold text-gold">{featured.price}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button className="inline-flex items-center gap-2 bg-gold px-7 py-4 font-bold text-coffee-950"><PackageCheck size={18} /> Add to Cart</button>
              <a href="/contact" className="inline-flex items-center gap-2 border border-cream/20 px-7 py-4 font-bold text-cream hover:border-gold"><MessageCircle size={18} /> Buy on WhatsApp</a>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2 lg:grid-cols-4">
          {visibleProducts.map((product) => (
            <motion.article key={product.name} {...fade} className="group bg-coffee-100 text-coffee-950 shadow-sm">
              <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-gradient-to-br from-coffee-900 via-coffee-700 to-forest">
                <button aria-label={`Add ${product.name} to wishlist`} className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-cream text-coffee-950 shadow-sm transition hover:text-gold">
                  <Heart size={18} />
                </button>
                <div className="relative h-40 w-28 bg-coffee-950 shadow-2xl transition duration-500 group-hover:scale-110">
                  <div className="h-12 bg-cream" />
                  <div className="mx-auto -mt-6 grid h-10 w-10 place-items-center rounded-full bg-coffee-950 text-[9px] font-black text-gold">MT</div>
                  <p className="mt-5 px-4 text-center font-display text-lg font-bold leading-none text-gold">Kaawa Mpologoma</p>
                  <div className="absolute bottom-4 left-4 right-4 h-3 bg-gold" />
                </div>
                <div className="absolute inset-x-4 bottom-4 hidden gap-2 opacity-0 transition group-hover:flex group-hover:opacity-100">
                  <a href={`/shop/${product.slug}`} className="flex flex-1 items-center justify-center gap-2 bg-cream px-3 py-3 text-xs font-bold text-coffee-950"><Eye size={15} /> Quick View</a>
                  <button className="flex flex-1 items-center justify-center gap-2 bg-gold px-3 py-3 text-xs font-bold text-coffee-950"><PackageCheck size={15} /> Add</button>
                </div>
              </div>
              <div className="p-6">
                <p className="text-xs font-bold uppercase tracking-[.22em] text-forest">{product.type}</p>
                <h3 className="mt-3 min-h-20 font-display text-3xl font-semibold leading-tight">{product.name}</h3>
                <p className="mt-3 min-h-16 text-sm leading-6 text-coffee-700">{product.notes}</p>
                <div className="mt-5 flex items-center gap-2 text-sm text-coffee-700">
                  <span className="text-gold">★★★★★</span>
                  <span>({product.reviews} Reviews)</span>
                </div>
                <p className="mt-4 text-2xl font-bold text-coffee-950">{product.price}</p>
                <div className="mt-4 grid gap-2 text-sm text-coffee-700">
                  <p><strong className="text-coffee-950">Pack:</strong> {product.profile}</p>
                  <p><strong className="text-coffee-950">Stock:</strong> {product.stock}</p>
                </div>
                <button className="mt-5 flex min-h-12 w-full items-center justify-center gap-2 bg-coffee-950 px-4 py-3 font-bold text-cream"><PackageCheck size={17} /> Add to Cart</button>
                <a href={`/shop/${product.slug}`} className="mt-3 flex min-h-12 w-full items-center justify-center gap-2 border border-coffee-950/15 px-4 py-3 font-bold text-coffee-950">Details <ArrowRight size={16} /></a>
                <p className="mt-4 text-sm font-semibold text-forest">Delivery: {product.delivery}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="bg-coffee-950 px-6 py-16 text-cream">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-5">
          {[
            [CreditCard, 'Visa'],
            [CreditCard, 'Mastercard'],
            [Smartphone, 'MTN MoMo'],
            [Smartphone, 'Airtel Money'],
            [Truck, 'Nationwide Delivery']
          ].map(([Icon, label]) => (
            <div key={label as string} className="flex min-h-24 items-center justify-center gap-3 border border-cream/15 bg-cream/[.05] p-5 text-center font-bold">
              <Icon className="text-gold" />
              <span>{label as string}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-cream px-6 py-20 text-coffee-950">
        <SectionTitle tone="dark" eyebrow="Shop flow" title="Built for a proper Kaawa Mpologoma shop." text="The current interface gives customers product listings and order actions, with clear spaces for cart, checkout, confirmation, and account workflows." />
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-4">
          {shopFlow.map(([title, text], index) => (
            <div key={title} className="border border-coffee-950/10 bg-coffee-100 p-6">
              <p className="font-display text-4xl font-semibold text-gold">0{index + 1}</p>
              <h3 className="mt-5 font-display text-3xl font-semibold">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-coffee-700">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-0 lg:grid-cols-2">
        <div className="bg-forest px-6 py-20 text-cream">
          <div className="mx-auto max-w-xl lg:ml-auto lg:mr-16">
            <p className="text-sm font-bold uppercase tracking-[.28em] text-gold">WhatsApp orders</p>
            <h3 className="mt-4 font-display text-5xl font-bold leading-tight">Need help choosing coffee?</h3>
            <p className="mt-5 text-lg leading-8 text-cream/75">Ask about roast choice, delivery, gifting, or bulk retail orders. Typical response: under 10 minutes.</p>
            <a href="/contact" className="mt-8 inline-flex items-center gap-2 bg-cream px-7 py-4 font-bold text-coffee-950"><MessageCircle size={18} /> Chat on WhatsApp</a>
          </div>
        </div>
        <div className="bg-coffee-100 px-6 py-20 text-coffee-950">
          <div className="mx-auto max-w-xl lg:ml-16">
            <p className="text-sm font-bold uppercase tracking-[.28em] text-forest">Customer reviews</p>
            <h3 className="mt-4 font-display text-5xl font-bold leading-tight">Loved for smooth daily brewing.</h3>
            <div className="mt-8 space-y-5">
              {['Rich aroma and smooth finish for morning coffee.', 'The gift pack feels premium and Ugandan.', 'Fast delivery and easy WhatsApp support.'].map((review) => (
                <blockquote key={review} className="border-l-4 border-gold bg-cream p-5">
                  <p className="text-gold">★★★★★</p>
                  <p className="mt-2 leading-7 text-coffee-700">{review}</p>
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-cream px-6 py-24 text-coffee-950">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2">
          <div>
            <p className="text-sm font-bold uppercase tracking-[.28em] text-forest">FAQ</p>
            <h3 className="mt-4 font-display text-5xl font-bold leading-tight">Quick answers before checkout.</h3>
          </div>
          <div className="space-y-4">
            {[
              ['How fast is delivery?', 'Most retail orders are prepared for 1-3 day delivery depending on location.'],
              ['Can I order by WhatsApp?', 'Yes. Customers can ask questions, confirm products, and place assisted orders.'],
              ['Do you support bulk orders?', 'Yes. Offices, retailers, events, and corporate gift buyers can request larger orders.']
            ].map(([question, answer]) => (
              <div key={question} className="border border-coffee-950/10 bg-coffee-100 p-5">
                <h4 className="font-display text-2xl font-semibold">{question}</h4>
                <p className="mt-2 leading-7 text-coffee-700">{answer}</p>
              </div>
            ))}
            <form className="mt-8 grid gap-3 bg-coffee-950 p-5 text-cream sm:grid-cols-[1fr_auto]">
              <input aria-label="Newsletter email" placeholder="Email for coffee updates" className="min-h-12 bg-cream px-4 text-coffee-950 outline-none" />
              <button className="min-h-12 bg-gold px-6 font-bold text-coffee-950">Subscribe</button>
            </form>
          </div>
        </div>
      </section>
    </section>
  );
}

export function Exports() {
  return (
    <section id="exports" className="bg-cream px-6 py-24 text-coffee-950">
      <SectionTitle tone="dark" eyebrow="Green coffee export" title="B2B sourcing for Robusta and Arabica buyers." text="A focused export surface for importers, roasters, distributors, and partners requesting consistent Ugandan green coffee supply." />
      <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2 lg:grid-cols-4">
        {exportGrades.map((grade) => (
          <motion.article key={grade.name} {...fade} className="border border-coffee-950/10 bg-coffee-100 p-6 shadow-sm">
            <Truck className="mb-8 text-forest" />
            <h3 className="font-display text-3xl font-semibold leading-tight">{grade.name}</h3>
            <dl className="mt-5 space-y-3 text-sm leading-6 text-coffee-700">
              <div><dt className="font-bold text-coffee-950">Origin</dt><dd>{grade.origin}</dd></div>
              <div><dt className="font-bold text-coffee-950">Cup</dt><dd>{grade.cup}</dd></div>
              <div><dt className="font-bold text-coffee-950">Processing</dt><dd>{grade.processing}</dd></div>
              <div><dt className="font-bold text-coffee-950">MOQ</dt><dd>{grade.moq}</dd></div>
              <div><dt className="font-bold text-coffee-950">Use</dt><dd>{grade.use}</dd></div>
            </dl>
            <a href={`/green-coffee/${grade.slug}`} className="mt-6 inline-flex items-center gap-2 font-semibold text-forest">Product sheet <FileDown size={16} /></a>
          </motion.article>
        ))}
      </div>
      <div className="mx-auto mt-12 grid max-w-7xl gap-8 bg-coffee-950 p-8 text-cream md:p-10 lg:grid-cols-[1fr_.8fr]">
        <div>
          <h3 className="font-display text-4xl font-semibold">Request quotation</h3>
          <p className="mt-4 max-w-2xl text-cream/70">Collect buyer name, destination, grade, volume, shipment window, and documentation needs. This block is ready to connect to a CRM or email workflow.</p>
        </div>
        <a href="/contact" className="inline-flex items-center justify-center gap-2 self-center bg-gold px-7 py-4 font-semibold text-coffee-950">Start export inquiry <ArrowRight size={18} /></a>
      </div>
    </section>
  );
}

export function Trust() {
  return (
    <section id="traceability" className="bg-coffee-900 px-6 py-24">
      <SectionTitle eyebrow="Certifications & traceability" title="Visible compliance for buyer confidence." text="Certification cards can become downloadable certificate links when official PDFs are provided." />
      <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-4">
        {certifications.map((cert) => (
          <motion.div key={cert} {...fade} className="border border-cream/15 bg-cream/[.05] p-7">
            <ShieldCheck className="mb-8 text-gold" />
            <h3 className="font-display text-3xl font-semibold text-cream">{cert}</h3>
            <p className="mt-3 text-sm leading-6 text-cream/60">Verification and documentation area for buyers, auditors, retail partners, and export counterparties.</p>
            <a href="/contact" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold"><FileDown size={15} /> Request document</a>
          </motion.div>
        ))}
      </div>
      <div className="mx-auto mt-12 grid max-w-7xl gap-5 md:grid-cols-3">
        {[
          ['Traceability system', 'Farm group records, lot handling, and buyer documentation support the movement from farm to export.'],
          ['Ethical sourcing', 'MTL links farmer empowerment, value addition, and transparent buyer relationships.'],
          ['Compliance readiness', 'EUDR training, Fairtrade practice, UNBS retail quality, and GACC China access are presented for due diligence.']
        ].map(([title, text]) => (
          <div key={title} className="border border-cream/15 bg-cream/[.05] p-6">
            <ClipboardCheck className="mb-5 text-forest" />
            <h3 className="font-display text-3xl font-semibold text-cream">{title}</h3>
            <p className="mt-3 leading-7 text-cream/65">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Sustainability() {
  return (
    <section id="sustainability" className="px-6 py-24">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.9fr_1.1fr]">
        <motion.div {...fade}>
          <Leaf className="mb-8 text-gold" size={44} />
          <h2 className="font-display text-5xl font-semibold text-cream md:text-7xl">Sustainability that starts with farmers.</h2>
          <p className="mt-6 text-lg leading-8 text-cream/70">A dedicated impact story for farmer empowerment, agroforestry, climate-smart agriculture, EUDR compliance, and community outcomes.</p>
        </motion.div>
        <motion.div {...fade} className="grid gap-4 sm:grid-cols-2">
          {impact.map((x) => (
            <div key={x} className="flex min-h-28 items-center gap-4 border border-cream/15 bg-cream/[.05] p-6">
              <Sprout className="shrink-0 text-forest" />
              <span className="font-display text-3xl leading-none text-cream">{x}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export function Markets() {
  return (
    <section id="markets" className="bg-cream px-6 py-24 text-coffee-950">
      <SectionTitle tone="dark" eyebrow="Global markets" title="Ugandan coffee moving across continents." text="Market blocks give international buyers a clear signal that MTL can support regional export programs." />
      <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-4">
        {markets.map((market) => <motion.div key={market} {...fade} className="border border-coffee-950/10 bg-coffee-100 p-8 text-center shadow-sm"><Globe2 className="mx-auto mb-5 text-forest" /><h3 className="font-display text-4xl">{market}</h3><p className="mt-3 text-sm leading-6 text-coffee-700">Buyer programs, samples, documentation, and quotation support.</p></motion.div>)}
      </div>
      <div className="mx-auto mt-10 grid max-w-7xl gap-6 bg-coffee-950 p-8 text-cream lg:grid-cols-[1fr_auto] lg:items-center">
        <div>
          <h3 className="font-display text-4xl font-semibold">Need a regional supply discussion?</h3>
          <p className="mt-3 text-cream/70">Use the export inquiry route for destination, grade, volume, sample, and compliance details.</p>
        </div>
        <a href="/contact" className="inline-flex items-center justify-center gap-2 bg-gold px-7 py-4 font-bold text-coffee-950">Buyer inquiry <ArrowRight size={18} /></a>
      </div>
    </section>
  );
}

export function ImpactPageSection() {
  return (
    <section className="bg-cream px-6 py-24 text-coffee-950">
      <SectionTitle tone="dark" eyebrow="Impact" title="Farmer inclusion, market access, and coffee productivity." text="MTL's impact story connects Buganda's farmer base with value addition, organized markets, sustainability, and export growth." />
      <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-4">
        {impactMetrics.map(([value, label]) => (
          <motion.div key={value} {...fade} className="border border-coffee-950/10 bg-coffee-100 p-6">
            <p className="font-display text-4xl font-semibold text-gold">{value}</p>
            <p className="mt-4 text-sm leading-6 text-coffee-700">{label}</p>
          </motion.div>
        ))}
      </div>
      <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-3">
        {[
          ['Farmer success stories', 'Profiles can highlight income improvement, quality gains, youth participation, women in coffee, and cooperative progress.'],
          ['Buganda contribution', 'The platform positions Buganda coffee farmers inside the wider Uganda export and value-addition agenda.'],
          ['Market access', 'Aggregation, quality control, and buyer relationships help smallholder farmers reach more dependable markets.']
        ].map(([title, text]) => (
          <article key={title} className="border border-coffee-950/10 bg-coffee-100 p-7">
            <Users className="mb-6 text-forest" />
            <h3 className="font-display text-4xl font-semibold leading-tight">{title}</h3>
            <p className="mt-4 leading-7 text-coffee-700">{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function FarmersSection() {
  return (
    <section className="px-6 py-24">
      <SectionTitle eyebrow="Farmer support" title="Training, standards, and routes into better coffee markets." text="A practical page for farmers, cooperatives, and farmer groups that want to understand how MTL supports the value chain." />
      <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2 lg:grid-cols-4">
        {farmerSupport.map(([title, text]) => (
          <motion.div key={title} {...fade} className="border border-cream/15 bg-cream/[.05] p-7">
            <Sprout className="mb-7 text-gold" />
            <h3 className="font-display text-3xl font-semibold text-cream">{title}</h3>
            <p className="mt-4 text-sm leading-6 text-cream/65">{text}</p>
          </motion.div>
        ))}
      </div>
      <div className="mx-auto mt-12 grid max-w-7xl gap-8 bg-forest p-8 text-cream lg:grid-cols-[1fr_auto] lg:items-center">
        <div>
          <h3 className="font-display text-4xl font-semibold">Join a farmer support conversation.</h3>
          <p className="mt-3 text-cream/75">Farmers and cooperatives can request field officer contact, group onboarding, quality guidance, or market access support.</p>
        </div>
        <a href="/contact" className="inline-flex items-center justify-center gap-2 bg-cream px-7 py-4 font-bold text-coffee-950">Contact farmer support <ArrowRight size={18} /></a>
      </div>
    </section>
  );
}

export function GallerySection() {
  return (
    <section className="bg-cream px-6 py-24 text-coffee-950">
      <SectionTitle tone="dark" eyebrow="Gallery" title="Visual proof across farms, processing, products, and people." text="These media categories are ready for official photography, video, field updates, and event documentation." />
      <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2 lg:grid-cols-3">
        {galleryItems.map(([title, text], index) => (
          <motion.article key={title} {...fade} className="overflow-hidden border border-coffee-950/10 bg-coffee-100 shadow-sm">
            <div className="flex aspect-[4/3] items-end bg-gradient-to-br from-coffee-950 via-coffee-700 to-forest p-6">
              <p className="font-display text-7xl font-semibold text-gold/80">0{index + 1}</p>
            </div>
            <div className="p-6">
              <h3 className="font-display text-3xl font-semibold">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-coffee-700">{text}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export function TeamPartners() {
  return (
    <section id="team" className="bg-coffee-900 px-6 py-24">
      <SectionTitle eyebrow="Leadership" title="Professional team presentation." text="Profiles are structured for board members, executive leadership, and operations staff once official photography is available." />
      <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-4">
        {team.map(([name, role]) => <div key={name} className="border border-cream/15 bg-cream/[.05] p-5"><div className="mb-5 aspect-[4/3] bg-gradient-to-br from-coffee-950 via-coffee-700 to-forest grayscale" /><h3 className="font-display text-2xl font-semibold text-cream">{name}</h3><p className="mt-2 text-sm text-cream/65">{role}</p></div>)}
      </div>
      <div id="partners" className="mx-auto mt-16 grid max-w-7xl gap-4 md:grid-cols-3">
        {partners.map(([name, detail]) => <div key={name} className="border border-cream/15 bg-cream/[.05] p-6"><p className="font-display text-3xl font-semibold text-gold">{name}</p><p className="mt-2 text-sm leading-6 text-cream/65">{detail}</p></div>)}
      </div>
    </section>
  );
}

export function TeamOnly() {
  return (
    <section id="team" className="bg-coffee-900 px-6 py-24">
      <SectionTitle eyebrow="Leadership" title="Professional team presentation." text="Profiles are structured for board members, executive leadership, and operations staff once official photography is available." />
      <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-4">
        {team.map(([name, role]) => <div key={name} className="border border-cream/15 bg-cream/[.05] p-5"><div className="mb-5 aspect-[4/3] bg-gradient-to-br from-coffee-950 via-coffee-700 to-forest grayscale" /><h3 className="font-display text-2xl font-semibold text-cream">{name}</h3><p className="mt-2 text-sm text-cream/65">{role}</p></div>)}
      </div>
    </section>
  );
}

export function PartnersOnly() {
  return (
    <section id="partners" className="bg-coffee-900 px-6 py-24">
      <SectionTitle eyebrow="Partners" title="Partnerships that strengthen the coffee value chain." text="Partner profiles are ready for logos, project details, and supporting documentation." />
      <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-3">
        {partners.map(([name, detail]) => <div key={name} className="border border-cream/15 bg-cream/[.05] p-6"><p className="font-display text-3xl font-semibold text-gold">{name}</p><p className="mt-2 text-sm leading-6 text-cream/65">{detail}</p></div>)}
      </div>
    </section>
  );
}

export function Blog() {
  return (
    <section id="blog" className="bg-cream px-6 py-24 text-coffee-950">
      <SectionTitle tone="dark" eyebrow="News & blog" title="Fresh stories for SEO, buyers, and farmers." text="Editorial cards cover farming tips, export updates, sustainability stories, company events, and industry news." />
      <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
        {posts.map(([title, text]) => (
          <article key={title} className="border border-coffee-950/10 bg-coffee-100 p-7 shadow-sm">
            <p className="text-sm font-bold uppercase tracking-[.2em] text-forest">Article</p>
            <h3 className="mt-5 font-display text-4xl font-semibold leading-tight">{title}</h3>
            <p className="mt-4 leading-7 text-coffee-700">{text}</p>
            <a href="/blog" className="mt-7 inline-flex items-center gap-2 font-semibold text-coffee-950">Read update <ArrowRight size={16} /></a>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="px-6 py-24">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <p className="mb-4 text-sm font-bold uppercase tracking-[.25em] text-gold">Contact</p>
          <h2 className="font-display text-5xl font-semibold leading-tight text-cream md:text-7xl">Simple paths for buyers and coffee lovers.</h2>
          <div className="mt-8 space-y-4 text-cream/75">
            <p className="flex items-center gap-3"><Mail className="text-gold" /> sales@mwanyiterimba.co.ug</p>
            <p className="flex items-center gap-3"><MessageCircle className="text-gold" /> WhatsApp and phone order support</p>
            <p className="flex items-center gap-3"><MapPin className="text-gold" /> Kampala, Uganda</p>
          </div>
        </div>
        <form className="grid gap-4 rounded-[2rem] bg-cream p-6 text-coffee-950 shadow-premium md:p-8">
          <div className="grid gap-4 md:grid-cols-2">
            <input aria-label="Name" placeholder="Full name" className="rounded-2xl border border-coffee-950/15 bg-white px-4 py-4 outline-none focus:border-forest" />
            <input aria-label="Email" placeholder="Email address" type="email" className="rounded-2xl border border-coffee-950/15 bg-white px-4 py-4 outline-none focus:border-forest" />
            <input aria-label="Phone" placeholder="Phone / WhatsApp" className="rounded-2xl border border-coffee-950/15 bg-white px-4 py-4 outline-none focus:border-forest" />
            <select aria-label="Inquiry type" className="rounded-2xl border border-coffee-950/15 bg-white px-4 py-4 outline-none focus:border-forest">
              <option>Retail order</option>
              <option>Green coffee export quote</option>
              <option>Request samples</option>
              <option>Partnership</option>
            </select>
          </div>
          <textarea aria-label="Message" placeholder="Tell us quantity, destination, product, grade, deadline, or any special request." rows={5} className="resize-none rounded-2xl border border-coffee-950/15 bg-white px-4 py-4 outline-none focus:border-forest" />
          <button className="rounded-full bg-coffee-950 px-6 py-4 font-extrabold text-cream transition hover:bg-gold hover:text-coffee-950">Send Inquiry</button>
          <p className="text-sm leading-6 text-coffee-700">For fastest response, include product type, quantity, delivery location, and whether you need retail coffee or green coffee export supply.</p>
        </form>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-coffee-950 px-6 py-12 text-cream/60">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-4">
        <div>
          <p className="font-display text-3xl text-cream">Mwanyi Terimba Limited</p>
          <p className="mt-3">Traceable. Sustainable. Export-ready coffee from Uganda.</p>
        </div>
        <div>
          <p className="font-semibold text-cream">Quick Links</p>
          <div className="mt-3 grid gap-2">
            <a href="/shop" className="hover:text-gold">Shop</a>
            <a href="/green-coffee" className="hover:text-gold">Export Coffee</a>
            <a href="/about" className="hover:text-gold">About</a>
            <a href="/markets" className="hover:text-gold">Markets</a>
            <a href="/sustainability" className="hover:text-gold">Sustainability</a>
          </div>
        </div>
        <div>
          <p className="font-semibold text-cream">Company</p>
          <div className="mt-3 grid gap-2">
            <a href="/impact" className="hover:text-gold">Impact</a>
            <a href="/farmers" className="hover:text-gold">Farmers</a>
            <a href="/certifications" className="hover:text-gold">Certifications</a>
            <a href="/team" className="hover:text-gold">Team</a>
            <a href="/partners" className="hover:text-gold">Partners</a>
            <a href="/gallery" className="hover:text-gold">Gallery</a>
            <a href="/blog" className="hover:text-gold">Blog</a>
          </div>
        </div>
        <div>
          <p className="font-semibold text-cream">Contact</p>
          <p className="mt-3">Updates for retail customers, exporters, and partners.</p>
          <a href="/contact" className="mt-4 inline-block text-gold">Send inquiry</a>
        </div>
      </div>
    </footer>
  );
}

export function AudienceGateway() {
  return (
    <section className="bg-cream px-6 py-24 text-coffee-950">
      <SectionTitle tone="dark" eyebrow="Start here" title="Two clear paths for two different customers." text="The homepage now directs visitors by intent so shoppers and export buyers do not compete for attention." />
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2">
        <motion.a href="/shop" {...fade} className="group rounded-[2rem] border border-coffee-950/10 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-premium md:p-10">
          <div className="mb-8 grid h-14 w-14 place-items-center rounded-2xl bg-forest text-cream"><ShoppingCart /></div>
          <h2 className="font-display text-5xl font-semibold leading-none md:text-6xl">For coffee lovers</h2>
          <p className="mt-5 max-w-xl text-lg leading-8 text-coffee-700">Buy roasted, ground, whole bean, sampler, and gift-pack coffee with delivery and WhatsApp support.</p>
          <span className="mt-8 inline-flex items-center gap-2 rounded-full bg-coffee-950 px-6 py-4 font-extrabold text-cream group-hover:bg-gold group-hover:text-coffee-950">Shop retail coffee <ArrowRight size={18} /></span>
        </motion.a>
        <motion.a href="/green-coffee" {...fade} className="group rounded-[2rem] border border-coffee-950/10 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-premium md:p-10">
          <div className="mb-8 grid h-14 w-14 place-items-center rounded-2xl bg-forest text-cream"><Globe2 /></div>
          <h2 className="font-display text-5xl font-semibold leading-none md:text-6xl">For importers & roasters</h2>
          <p className="mt-5 max-w-xl text-lg leading-8 text-coffee-700">Source traceable Robusta and Arabica lots with grade details, sample support, documentation, and quotations.</p>
          <span className="mt-8 inline-flex items-center gap-2 rounded-full bg-coffee-950 px-6 py-4 font-extrabold text-cream group-hover:bg-gold group-hover:text-coffee-950">Source green coffee <ArrowRight size={18} /></span>
        </motion.a>
      </div>
    </section>
  );
}

export function BuyerTrustPanel() {
  const items = [
    ['Trust', 'Certifications, EUDR readiness, UNBS retail quality, and traceability documentation are visible early.'],
    ['Clarity', 'Products are separated by retail coffee and export green coffee, with clear buyer actions.'],
    ['Proof', 'Farmer numbers, supply capacity, markets, partners, and compliance signals build confidence.'],
    ['Action', 'Every major section ends with one strong call to action: buy, source, request sample, or contact.']
  ];
  return (
    <section className="px-6 py-24">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
        <motion.div {...fade}>
          <p className="mb-4 text-sm font-bold uppercase tracking-[.25em] text-gold">Professional UX</p>
          <h2 className="font-display text-5xl font-semibold leading-tight text-cream md:text-7xl">Designed to build confidence before asking for the sale.</h2>
          <p className="mt-6 text-lg leading-8 text-cream/70">Modern commercial sites sell through clarity: strong headline, trust proof, product choice, social proof, and direct contact routes.</p>
        </motion.div>
        <div className="grid gap-4 sm:grid-cols-2">
          {items.map(([title, text]) => (
            <motion.div key={title} {...fade} className="rounded-[1.5rem] border border-cream/15 bg-cream/[.06] p-7">
              <Check className="mb-6 text-gold" />
              <h3 className="font-display text-3xl font-semibold text-cream">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-cream/65">{text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  return (
    <section className="bg-coffee-900 px-6 py-24">
      <SectionTitle eyebrow="Social proof" title="Trust messages ready for real buyer, farmer, and partner quotes." text="Replace these placeholders with actual testimonials when available; the layout already supports credibility-driven selling." />
      <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
        {[
          ['Retail customer', 'Smooth flavour, beautiful packaging, and fast local support make Kaawa Mpologoma easy to recommend.'],
          ['Export buyer', 'The grade structure and documentation path make sourcing conversations straightforward and professional.'],
          ['Farmer group', 'Training, aggregation, and market access help farmers understand quality and reach better opportunities.']
        ].map(([role, quote]) => (
          <motion.figure key={role} {...fade} className="rounded-[1.5rem] border border-cream/15 bg-cream/[.06] p-7">
            <div className="text-gold">★★★★★</div>
            <blockquote className="mt-5 text-lg leading-8 text-cream/82">“{quote}”</blockquote>
            <figcaption className="mt-6 text-sm font-bold uppercase tracking-[.2em] text-gold">{role}</figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}

export function FinalCTA() {
  return (
    <section className="bg-cream px-6 py-20 text-coffee-950">
      <div className="mx-auto grid max-w-7xl gap-8 rounded-[2rem] bg-coffee-950 p-8 text-cream md:p-12 lg:grid-cols-[1fr_auto] lg:items-center">
        <div>
          <p className="text-sm font-bold uppercase tracking-[.25em] text-gold">Next step</p>
          <h2 className="mt-4 font-display text-5xl font-semibold leading-tight md:text-6xl">Ready to buy coffee or discuss export supply?</h2>
          <p className="mt-5 max-w-2xl text-cream/70">Use the fastest route: shop retail packs, request a green coffee quote, or speak to the team about partnerships.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href="/shop" className="rounded-full bg-gold px-7 py-4 font-extrabold text-coffee-950">Shop Coffee</a>
          <a href="/contact" className="rounded-full border border-cream/25 px-7 py-4 font-extrabold text-cream hover:border-gold">Contact Team</a>
        </div>
      </div>
    </section>
  );
}
