import { Nav } from '@/components/Nav';
import { PageHeader } from '@/components/PageHeader';
import { Footer, Story, TeamPartners } from '@/components/Sections';

export default function AboutPage() {
  return (
    <main>
      <Nav />
      <PageHeader eyebrow="About Mwanyi Terimba" title="A Buganda Kingdom-backed coffee company with global ambition." text="Learn about Mwanyi Terimba Limited, the Emmwanyi Terimba initiative, leadership, partners, and the company story." />
      <Story />
      <TeamPartners />
      <Footer />
    </main>
  );
}
