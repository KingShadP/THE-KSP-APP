import type { Metadata } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { Cursor } from '../components/Cursor';
import { AudioProvider } from '../components/AudioProvider';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-jakarta',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'KINGSHADP Official',
  description:
    'KINGSHADP is a music artist persona and luxury creative universe built around power, identity, confidence, and self-mythology.',
  openGraph: {
    title: 'KINGSHADP Official',
    description:
      'KINGSHADP is a music artist persona and luxury creative universe built around power, identity, confidence, and self-mythology.',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} ${jetbrains.variable} scroll-smooth`}
    >
      <body className="bg-[#050505] text-[#E5E4E2] font-sans antialiased overflow-x-hidden">
        <Cursor />
        <AudioProvider>{children}</AudioProvider>
      </body>
    </html>
  );
}
