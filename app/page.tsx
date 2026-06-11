import { Nav } from '@/components/Nav';
import { Hero } from '@/components/Hero';
import { AudienceGateway, BuyerTrustPanel, CertificationStrip, Exports, FinalCTA, Footer, ImpactPageSection, Journey, Markets, ProductPreview, Products, Stats, Story, Sustainability, Testimonials } from '@/components/Sections';

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <AudienceGateway />
      <Stats />
      <CertificationStrip />
      <ProductPreview />
      <BuyerTrustPanel />
      <Products />
      <Exports />
      <Story />
      <Journey />
      <Sustainability />
      <ImpactPageSection />
      <Markets />
      <Testimonials />
      <FinalCTA />
      <Footer />
    </main>
  );
}
