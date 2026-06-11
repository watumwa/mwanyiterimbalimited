import { Nav } from '@/components/Nav';
import { PageHeader } from '@/components/PageHeader';
import { Footer, ImpactPageSection, Sustainability } from '@/components/Sections';

export default function ImpactPage() {
  return (
    <main>
      <Nav />
      <PageHeader eyebrow="Impact" title="Farmer inclusion, market access, and value-chain growth." text="Impact reporting for smallholder farmers, women, youth, PWD participation, productivity, incomes, and Buganda's contribution to coffee exports." />
      <ImpactPageSection />
      <Sustainability />
      <Footer />
    </main>
  );
}
