import { Nav } from '@/components/Nav';
import { PageHeader } from '@/components/PageHeader';
import { Exports, Footer, Markets } from '@/components/Sections';

export default function MarketsPage() {
  return (
    <main>
      <Nav />
      <PageHeader eyebrow="Markets" title="Ugandan coffee for Africa, Europe, the Middle East, and Asia." text="A global market view for buyers who need export capability, grade clarity, sample support, and regional quotation conversations." />
      <Markets />
      <Exports />
      <Footer />
    </main>
  );
}
