import { Nav } from '@/components/Nav';
import { PageHeader } from '@/components/PageHeader';
import { Footer, Products } from '@/components/Sections';

export default function ShopPage() {
  return (
    <main>
      <Nav />
      <PageHeader eyebrow="Online shop" title="Kaawa Mpologoma coffee for homes, offices, and gifts." text="Browse roasted coffee, ground coffee, beans, and gift packs prepared for online orders and retail customers." />
      <Products />
      <Footer />
    </main>
  );
}
