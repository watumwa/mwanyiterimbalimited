import { Nav } from '@/components/Nav';
import { PageHeader } from '@/components/PageHeader';
import { Blog, Footer } from '@/components/Sections';

export default function BlogPage() {
  return (
    <main>
      <Nav />
      <PageHeader eyebrow="News & blog" title="Coffee farming tips, export updates, and sustainability stories." text="A content hub for SEO, farmer education, buyer updates, company events, and industry news." />
      <Blog />
      <Footer />
    </main>
  );
}
