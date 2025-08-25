import type React from 'react';
import type { Metadata } from 'next';
import { Inter, Manrope } from 'next/font/google';
import { Toaster } from '@/components/ui/toaster';
import { Header } from '@/components/header';
import { CategorySection } from '@/components/category-section';
import './globals.css';

const inter = Inter({
   subsets: ['latin'],
   display: 'swap',
   variable: '--font-inter',
});

const manrope = Manrope({
   subsets: ['latin'],
   display: 'swap',
   variable: '--font-manrope',
});

export const metadata: Metadata = {
   title: 'Dealsbuz - Best Electronics Deals & Offers',
   description:
      'Discover amazing deals on electronics, gadgets, and home appliances. Quality products at unbeatable prices.',
   generator: 'v0.app',
};

export default function RootLayout({
   children,
}: Readonly<{
   children: React.ReactNode;
}>) {
   return (
      <html
         lang="en"
         className={`${inter.variable} ${manrope.variable} antialiased`}
      >
         <body>
            <Header />
            <main className="min-h-screen">{children}</main>
            <Toaster />
         </body>
      </html>
   );
}
