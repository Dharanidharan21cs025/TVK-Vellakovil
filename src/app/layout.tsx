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
    <html lang="ta" data-language="ta" className="overflow-x-hidden">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Noto+Sans+Tamil:wght@400;500;600&family=Poppins:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-zinc-900 font-sans font-normal antialiased selection:bg-tvkYellow-300 selection:text-tvkRed-900 overflow-x-hidden w-full max-w-full">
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
