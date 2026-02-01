import type { Metadata, Viewport } from 'next';
import { Barlow } from 'next/font/google';
import '@/styles/globals.css';

const barlow = Barlow({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Live Score - Football Matches',
  description: 'Live football scores and match results',
  icons: '/favicon.ico',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={barlow.className}>
      <body>{children}</body>
    </html>
  );
}
