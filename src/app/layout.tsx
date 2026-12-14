import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { LanguageProvider } from '@/components/LanguageContext';

export const metadata: Metadata = {
  title: 'தமிழக வெற்றிக் கழகம் | வெள்ளக்கோவில் கிழக்கு ஒன்றியம்',
  description: 'Official digital portal of Tamizhaga Vettri Kazhagam (TVK) - Vellakovil East Union, Kangeyam Constituency, Tiruppur District.',
  keywords: 'தமிழக வெற்றிக் கழகம், TVK, வெள்ளக்கோவில் கிழக்கு ஒன்றியம், Vellakovil East Union, Kangeyam, Tiruppur',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ta" className="overflow-x-hidden">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,800;0,900;1,400;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Noto+Sans+Tamil:wght@400;500;600;700;800&family=Mukta+Malar:wght@400;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans antialiased selection:bg-tvkYellow-300 selection:text-tvkRed-900 overflow-x-hidden w-full max-w-full">
        <LanguageProvider>
          <Navbar />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
