import { Nav } from '@/components/Nav';
import { PageHeader } from '@/components/PageHeader';
import { Footer, TeamOnly } from '@/components/Sections';

export default function TeamPage() {
  return (
    <main>
      <Nav />
      <PageHeader eyebrow="Team" title="Leadership and operations behind Mwanyi Terimba." text="Board, executive, sales, finance, green coffee, project, and sustainability profiles for professional buyer confidence." />
      <TeamOnly />
      <Footer />
    </main>
  );
}
