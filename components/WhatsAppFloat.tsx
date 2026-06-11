'use client';

import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';

export function WhatsAppFloat() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let scrollTimer: ReturnType<typeof setTimeout>;

    const handleScroll = () => {
      setVisible(false);
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => setVisible(true), 650);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(scrollTimer);
    };
  }, []);

  return (
    <a
      href="/contact"
      aria-label="Chat on WhatsApp"
      className={`fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-4 font-extrabold text-white shadow-[0_18px_45px_rgba(0,0,0,.32)] transition duration-300 hover:-translate-y-1 hover:bg-[#1fb95a] sm:bottom-7 sm:right-7 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-8 opacity-0'
      }`}
    >
      <MessageCircle size={20} />
      <span className="text-sm">WhatsApp</span>
    </a>
  );
}
