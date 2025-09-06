import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'AgentBloom - Cultivate Your On-Chain Agent Economy',
  description: 'A platform for users to launch, optimize, and manage AI agents for on-chain tasks and bounties, fostering a sustainable economic ecosystem.',
  openGraph: {
    title: 'AgentBloom',
    description: 'Cultivate Your On-Chain Agent Economy',
    images: ['/og-image.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
