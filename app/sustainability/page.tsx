import { Nav } from '@/components/Nav';
import { PageHeader } from '@/components/PageHeader';
import { Footer, Sustainability } from '@/components/Sections';

export default function SustainabilityPage() {
  return (
    <main>
      <Nav />
      <PageHeader eyebrow="Sustainability & impact" title="Farmer-centered coffee, climate-smart agriculture, and traceable sourcing." text="A dedicated impact page for farmer empowerment, agroforestry, EUDR compliance, and community outcomes." />
      <Sustainability />
      <Footer />
    </main>
  );
}
