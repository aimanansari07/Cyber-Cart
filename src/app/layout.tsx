// src/app/layout.tsx
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { NextAuthProvider } from '@/components/Providers';
import ChatWidget from '@/components/ChatWidget'; // Import the widget

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'CyberCart - Modern E-Commerce',
  description: 'A full-fledged e-commerce platform with AI assistant.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <NextAuthProvider>
          <Header />
          <main className="container" style={{ paddingTop: '6rem', paddingBottom: '2rem' }}>
            {children}
          </main>
          <Footer />
          <ChatWidget /> {/* Add the widget here */}
        </NextAuthProvider>
      </body>
    </html>
  );
}