import type { Metadata } from 'next';
import './globals.css';

const GOOGLE_FONTS_HREF =
  'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@400;600;700&family=Chakra+Petch:wght@500;600;700&family=Cinzel:wght@600;700&family=Creepster&family=Fredoka:wght@500;600;700&family=IBM+Plex+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&family=Lora:wght@500;600;700&family=Orbitron:wght@600;700&family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,600;1,700;1,800&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Rajdhani:wght@500;600;700&family=Silkscreen:wght@400;700&family=Source+Serif+4:wght@400;600;700&family=Space+Mono:wght@400;700&display=swap';

export const metadata: Metadata = {
  title: 'Presentasi Interaktif',
  description:
    'Web presentasi interaktif dengan canvas bebas, kartu dropdown, popup modal, tema Default, Brutalis, Cyberpunk, Hacker, Astronomi, Ghost, Halloween, Aquarium, Detective, Summer, Pixel 8-Bit, Pixel Dino, Zodiak, Tarot, Joker, AI Nexus & Tax, ekspor HTML mandiri, dan Orias AI.',
  openGraph: {
    title: 'Presentasi Interaktif',
    description:
      'Web presentasi interaktif dengan canvas bebas, kartu dropdown, popup modal, tema Default, Brutalis, Cyberpunk, Hacker, Astronomi, Ghost, Halloween, Aquarium, Detective, Summer, Pixel 8-Bit, Pixel Dino, Zodiak, Tarot, Joker, AI Nexus & Tax, ekspor HTML mandiri, dan Orias AI.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Presentasi Interaktif',
    description:
      'Web presentasi interaktif dengan canvas bebas, kartu dropdown, popup modal, tema Default, Brutalis, Cyberpunk, Hacker, Astronomi, Ghost, Halloween, Aquarium, Detective, Summer, Pixel 8-Bit, Pixel Dino, Zodiak, Tarot, Joker, AI Nexus & Tax, ekspor HTML mandiri, dan Orias AI.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" data-theme="default" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link rel="stylesheet" href={GOOGLE_FONTS_HREF} />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
