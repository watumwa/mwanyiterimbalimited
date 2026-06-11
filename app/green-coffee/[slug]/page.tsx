import { notFound } from 'next/navigation';
import { Nav } from '@/components/Nav';
import { PageHeader } from '@/components/PageHeader';
import { Footer, Trust } from '@/components/Sections';
import { exportGrades } from '@/data/site';
import { ArrowRight, FileDown, FlaskConical, MapPin, PackageCheck, ShieldCheck } from 'lucide-react';

export function generateStaticParams() {
  return exportGrades.map((grade) => ({ slug: grade.slug }));
}

export default async function GreenCoffeeDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const grade = exportGrades.find((item) => item.slug === slug);

  if (!grade) notFound();

  return (
    <main>
      <Nav />
      <PageHeader eyebrow="Export product sheet" title={grade.name} text={`${grade.origin}. ${grade.cup}.`} />
      <section className="bg-cream px-6 py-24 text-coffee-950">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[
            [MapPin, 'Origin', grade.origin],
            [FlaskConical, 'Cup profile', grade.cup],
            [PackageCheck, 'Processing', grade.processing],
            [ShieldCheck, 'Altitude', grade.altitude],
            [PackageCheck, 'Availability', grade.availability],
            [PackageCheck, 'MOQ', grade.moq]
          ].map(([Icon, label, value]) => (
            <div key={label as string} className="border border-coffee-950/10 bg-coffee-100 p-7">
              <Icon className="mb-7 text-forest" />
              <p className="text-xs font-bold uppercase tracking-[.22em] text-forest">{label as string}</p>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight">{value as string}</h2>
            </div>
          ))}
        </div>
        <div className="mx-auto mt-12 grid max-w-7xl gap-8 bg-coffee-950 p-8 text-cream lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[.28em] text-gold">Buyer action</p>
            <h2 className="mt-4 font-display text-5xl font-bold leading-tight">Request a sample, quotation, or certificate pack.</h2>
            <p className="mt-4 max-w-2xl leading-7 text-cream/70">Include destination, grade, target volume, shipment window, documentation needs, and whether you need a sample before contract discussion.</p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <a href="/contact" className="inline-flex items-center justify-center gap-2 bg-gold px-7 py-4 font-bold text-coffee-950">Start inquiry <ArrowRight size={18} /></a>
            <a href="/contact" className="inline-flex items-center justify-center gap-2 border border-cream/20 px-7 py-4 font-bold text-cream"><FileDown size={18} /> Product sheet</a>
          </div>
        </div>
      </section>
      <Trust />
      <Footer />
    </main>
  );
}
