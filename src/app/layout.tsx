import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { AppProvider } from '@/components/AppContext';
import { Poppins, PT_Sans } from 'next/font/google';
import { cn } from '@/lib/utils';
import { getHeaderData, getFooterData } from '@/lib/data';

const ptSans = PT_Sans({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-pt-sans',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-poppins',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://radiobushra.com';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Radio Bushra',
    template: `%s | Radio Bushra`,
  },
  description: 'A modern online radio station. Tune in for the best music and shows from Radio Bushra.',
  openGraph: {
    title: {
        default: 'Radio Bushra',
        template: `%s | Radio Bushra`,
    },
    description: 'The ultimate online radio experience from Radio Bushra.',
    url: siteUrl,
    siteName: 'Radio Bushra',
    locale: 'en_US',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  twitter: {
    title: 'Radio Bushra',
    card: 'summary_large_image',
  },
  icons: {
    icon: '/favicon.ico',
  }
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const headerData = await getHeaderData();
  const footerData = await getFooterData();

  return (
    <html lang="en" className={cn("dark", ptSans.variable, poppins.variable)}>
      <body className="font-body antialiased">
        <AppProvider>
          <div className="relative flex min-h-dvh flex-col bg-background">
            <Header headerData={headerData}/>
            <main className="flex-1">{children}</main>
            <Footer footerData={footerData} />
          </div>
          <Toaster />
        </AppProvider>
      </body>
    </html>
  );
}
