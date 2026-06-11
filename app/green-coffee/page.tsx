import { Nav } from '@/components/Nav';
import { PageHeader } from '@/components/PageHeader';
import { Exports, Footer, Markets, Trust } from '@/components/Sections';

export default function GreenCoffeePage() {
  return (
    <main>
      <Nav />
      <PageHeader eyebrow="Green coffee export" title="Traceable Ugandan Robusta and Arabica for global buyers." text="A focused B2B page for importers, roasters, distributors, and partners requesting consistent green coffee supply." />
      <Exports />
      <Trust />
      <Markets />
      <Footer />
    </main>
  );
}
