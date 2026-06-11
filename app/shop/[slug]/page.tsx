import { notFound } from 'next/navigation';
import { Nav } from '@/components/Nav';
import { PageHeader } from '@/components/PageHeader';
import { Footer } from '@/components/Sections';
import { products } from '@/data/site';
import { ArrowRight, FileDown, PackageCheck, ShieldCheck, Truck } from 'lucide-react';

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);

  if (!product) notFound();

  return (
    <main>
      <Nav />
      <PageHeader eyebrow={product.type} title={product.name} text={product.notes} />
      <section className="bg-cream px-6 py-24 text-coffee-950">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-start">
          <div className="sticky top-28 overflow-hidden bg-gradient-to-br from-coffee-950 via-coffee-700 to-forest p-8">
            <div className="mx-auto flex min-h-[460px] max-w-sm items-center justify-center">
              <div className="h-80 w-56 bg-coffee-950 shadow-premium">
                <div className="h-24 bg-cream" />
                <div className="mx-auto -mt-12 grid h-20 w-20 place-items-center rounded-full bg-coffee-950 text-xs font-black text-gold">MTL</div>
                <div className="mt-8 px-8 text-center">
                  <p className="font-display text-3xl font-bold text-gold">Kaawa Mpologoma</p>
                  <div className="mt-8 h-8 bg-gold" />
                  <div className="mt-3 h-10 bg-coffee-950" />
                </div>
              </div>
            </div>
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-[.28em] text-forest">{product.stock}</p>
            <h2 className="mt-3 font-display text-5xl font-bold leading-tight md:text-7xl">{product.price}</h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-coffee-700">{product.profile}</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                ['Origin', product.origin],
                ['Roast', product.roast],
                ['Packaging', product.packSizes.join(', ')],
                ['MOQ', product.moq],
                ['Delivery', product.delivery],
                ['Category', product.category]
              ].map(([label, value]) => (
                <div key={label} className="border border-coffee-950/10 bg-coffee-100 p-5">
                  <p className="text-xs font-bold uppercase tracking-[.22em] text-forest">{label}</p>
                  <p className="mt-2 font-display text-2xl font-semibold">{value}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {product.features.map((feature) => (
                <p key={feature} className="flex items-center gap-3 text-coffee-800"><PackageCheck className="text-gold" size={18} />{feature}</p>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              {product.certifications.map((cert) => (
                <span key={cert} className="inline-flex items-center gap-2 border border-coffee-950/10 bg-coffee-100 px-4 py-3 text-sm font-bold"><ShieldCheck size={16} className="text-forest" />{cert}</span>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <button className="inline-flex items-center gap-2 bg-gold px-7 py-4 font-bold text-coffee-950"><PackageCheck size={18} /> Add to Cart</button>
              <a href="/contact" className="inline-flex items-center gap-2 bg-coffee-950 px-7 py-4 font-bold text-cream"><Truck size={18} /> Retail inquiry</a>
              <a href="/contact" className="inline-flex items-center gap-2 border border-coffee-950/15 px-7 py-4 font-bold text-coffee-950"><FileDown size={18} /> Product sheet</a>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-coffee-900 px-6 py-20 text-cream">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[.28em] text-gold">Wholesale and distribution</p>
            <h2 className="mt-4 font-display text-5xl font-bold leading-tight">Need Kaawa Mpologoma for a shop, cafe, school, restaurant, or office?</h2>
          </div>
          <a href="/contact" className="inline-flex items-center justify-center gap-2 bg-gold px-7 py-4 font-bold text-coffee-950">Request supply quote <ArrowRight size={18} /></a>
        </div>
      </section>
      <Footer />
    </main>
  );
}
