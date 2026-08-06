import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://mrjuuls.github.io'),
  title: 'JVT Studios — Game Development Portfolio',
  description:
    'JVT Studios is het game label van Julius. Game development portfolio: platformers, horror, VR, multiplayer en meer.',
  openGraph: {
    siteName: 'JVT Studios',
    locale: 'en_US',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg">{children}</body>
    </html>
  );
}
