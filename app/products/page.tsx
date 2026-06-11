import { Nav } from '@/components/Nav';
import { PageHeader } from '@/components/PageHeader';
import { Exports, Footer, ProductPreview, Products } from '@/components/Sections';

export default function ProductsPage() {
  return (
    <main>
      <Nav />
      <PageHeader eyebrow="Our coffee" title="Green coffee, roasted coffee, and ground coffee." text="A focused product hub for export buyers, retail customers, distributors, cafes, schools, restaurants, and offices." />
      <ProductPreview />
      <Products />
      <Exports />
      <Footer />
    </main>
  );
}
