import type {Metadata} from 'next';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Toaster } from '@/components/ui/toaster';

export const metadata: Metadata = {
  title: 'PIXORA — Studio image & digital (Haute-Loire 43)',
  description: 'Studio digital premium en Haute-Loire. Branding, Web Design et Photographie pour les PME. Structurer votre image pour accélérer votre croissance.',
  openGraph: {
    title: 'PIXORA — Studio image & digital',
    description: 'Accompagnement stratégique et visuel pour PME en Haute-Loire.',
    images: ['https://picsum.photos/seed/pixora-og/1200/630'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@600;700&display=swap" rel="stylesheet" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "PIXORA — Studio image & digital",
              "address": {
                "@type": "PostalAddress",
                "addressRegion": "Haute-Loire",
                "addressCountry": "FR"
              },
              "description": "Studio digital premium spécialisé pour les PME en Haute-Loire (43).",
              "url": "https://pixora.fr",
              "areaServed": "Haute-Loire (43)",
              "priceRange": "$$"
            })
          }}
        />
      </head>
      <body className="font-body antialiased min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow pt-20">
          {children}
        </main>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
