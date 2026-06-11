import { Nav } from '@/components/Nav';
import { PageHeader } from '@/components/PageHeader';
import { Contact, Footer } from '@/components/Sections';

export default function ContactPage() {
  return (
    <main>
      <Nav />
      <PageHeader eyebrow="Contact" title="Talk to Mwanyi Terimba about orders, exports, and partnerships." text="Use the inquiry form for retail orders, export quotations, partnerships, and general company communication." />
      <Contact />
      <Footer />
    </main>
  );
}
