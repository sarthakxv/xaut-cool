import type { Metadata } from 'next';
import { JetBrains_Mono } from 'next/font/google';
import { Providers } from '@/components/Providers';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import './globals.css';

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
});

export const metadata: Metadata = {
  title: 'xaut.cool — XAUT Supply Tracker',
  description:
    'Track the total supply of Tether Gold (XAUT) across all chains using on-chain data.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${jetbrainsMono.variable} min-h-screen font-[family-name:var(--font-jetbrains-mono)] antialiased`}>
        <Providers>
          <Header />
          <main className="mx-auto max-w-[515px] px-4 py-8">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
