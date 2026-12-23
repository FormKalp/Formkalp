import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import './globals.css';
import ScriptsLoader from '@/components/ScriptsLoader';

export const metadata: Metadata = {
  title: 'FORMKALP — The Era of New Forms',
  description: 'Architecture, product design and manufacturing — connected by a shared pursuit of new forms.',
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Crect width='40' height='40' fill='%23161514'/%3E%3Cpath d='M3 3h34L25 14H14v23H3z' fill='%23eee9df'/%3E%3Cpath d='M17 17h15L17 32z' fill='%238d493d'/%3E%3C/svg%3E",
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#090909',
  colorScheme: 'dark light',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="dark" className="theme-dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;500;600;700&family=Bodoni+Moda:ital,opsz,wght@0,6..96,500;0,6..96,700;1,6..96,500;1,6..96,700&family=Cinzel:wght@600;700;800&family=Cormorant+Garamond:ital,wght@0,600;1,600;1,700&family=Inter:wght@400;500;600;700&family=Oswald:wght@500;600;700&family=Playfair+Display:ital,wght@0,600;1,600;1,700&family=Space+Grotesk:wght@500;600;700&family=Space+Mono:ital,wght@0,400;0,700;1,400&family=Syne:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
        <link rel="preconnect" href="https://unpkg.com" />
        <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
      </head>
      <body>
        <Script src="/scripts/script-0.js" strategy="beforeInteractive" />
        {children}
        <ScriptsLoader />
      </body>
    </html>
  );
}
