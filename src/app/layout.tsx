
import type { Metadata } from 'next';
import { Toaster } from "@/components/ui/toaster"
import { CartProvider } from '@/hooks/use-cart.tsx';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { BottomNav } from '@/components/layout/bottom-nav';
import { cn } from '@/lib/utils';
import './globals.css';
import { Suspense } from 'react';
import Loading from './loading';

export const metadata: Metadata = {
  title: 'Sweet Surrender',
  description: 'A delightful journey into the world of artisanal bakery and sweets.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#F4D8CD" />
        <link rel="manifest" href="/manifest.json" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className={cn('font-body antialiased min-h-screen flex flex-col bg-background')}>
        <Suspense fallback={<Loading />}>
          <CartProvider>
            <Header />
            <main className="flex-grow pb-24 md:pb-8 pt-4 md:pt-0">
              {children}
            </main>
            <Footer />
            <BottomNav />
            <Toaster />
          </CartProvider>
        </Suspense>
      </body>
    </html>
  );
}
