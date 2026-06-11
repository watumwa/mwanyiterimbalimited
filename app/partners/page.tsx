import { Nav } from '@/components/Nav';
import { PageHeader } from '@/components/PageHeader';
import { Footer, PartnersOnly } from '@/components/Sections';

export default function PartnersPage() {
  return (
    <main>
      <Nav />
      <PageHeader eyebrow="Partners" title="Institutional partners supporting export readiness and farmer value chains." text="A dedicated space for partner logos, partnership summaries, and development support from Enabel, CBI, aBi, and future collaborators." />
      <PartnersOnly />
      <Footer />
    </main>
  );
}
