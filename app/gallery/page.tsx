import { Nav } from '@/components/Nav';
import { PageHeader } from '@/components/PageHeader';
import { Footer, GallerySection } from '@/components/Sections';

export default function GalleryPage() {
  return (
    <main>
      <Nav />
      <PageHeader eyebrow="Gallery" title="Farms, farmers, processing, packaging, team activities, and events." text="A media-ready page for official photos and videos showing the real coffee value chain behind Mwanyi Terimba Limited." />
      <GallerySection />
      <Footer />
    </main>
  );
}
