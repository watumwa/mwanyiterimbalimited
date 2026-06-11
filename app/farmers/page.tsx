import { Nav } from '@/components/Nav';
import { PageHeader } from '@/components/PageHeader';
import { FarmersSection, Footer } from '@/components/Sections';

export default function FarmersPage() {
  return (
    <main>
      <Nav />
      <PageHeader eyebrow="Farmers" title="Support for farmers, cooperatives, and farmer groups." text="Training, extension services, quality standards, market access, and farmer support paths for the Mwanyi Terimba value chain." />
      <FarmersSection />
      <Footer />
    </main>
  );
}
