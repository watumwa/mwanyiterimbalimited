import { Nav } from '@/components/Nav';
import { PageHeader } from '@/components/PageHeader';
import { Footer, Trust } from '@/components/Sections';

export default function CertificationsPage() {
  return (
    <main>
      <Nav />
      <PageHeader eyebrow="Certifications & traceability" title="Compliance signals for buyers, auditors, and retail partners." text="Fair Trade, EUDR, UNBS, GACC, and traceability information can live here with downloadable certificates when available." />
      <Trust />
      <Footer />
    </main>
  );
}
