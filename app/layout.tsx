import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import { WhatsAppFloat } from '@/components/WhatsAppFloat';
import './globals.css';

const display = Playfair_Display({ subsets: ['latin'], variable: '--font-display', weight: ['500','600','700','800'] });
const body = Inter({ subsets: ['latin'], variable: '--font-body' });

export const metadata: Metadata = {
  title: 'Mwanyi Terimba Limited | Uganda Coffee Exporters',
  description: 'Buganda Kingdom-backed coffee exporting and value addition company offering traceable, sustainable, export-ready Ugandan coffee.',
  keywords: ['Uganda coffee exporters', 'specialty coffee Uganda', 'Fair Trade coffee Uganda', 'Robusta exporters Uganda', 'coffee from Buganda'],
  openGraph: {
    title: 'Mwanyi Terimba Limited',
    description: 'Traceable. Sustainable. Export-ready coffee from Uganda.',
    type: 'website'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="font-body noise">
        {children}
        <WhatsAppFloat />
      </body>
    </html>
  );
}
