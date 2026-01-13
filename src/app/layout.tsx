import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import WhatsappButton from '@/components/layout/whatsapp-button';
import { Poppins, Roboto } from 'next/font/google';
import { cn } from '@/lib/utils';
import MobileCtaBar from '@/components/layout/mobile-cta-bar';
import TopBar from '@/components/layout/top-bar';

export const metadata: Metadata = {
  title: 'DF Informática BH',
  description: 'Soluções de TI e Cibersegurança para sua empresa',
};

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['700', '800'],
  variable: '--font-poppins',
});

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-roboto',
});


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn(
        "font-sans antialiased",
        poppins.variable,
        roboto.variable
      )}>
        <TopBar />
        <main>{children}</main>
        <WhatsappButton />
        <MobileCtaBar />
        <Toaster />
      </body>
    </html>
  );
}
