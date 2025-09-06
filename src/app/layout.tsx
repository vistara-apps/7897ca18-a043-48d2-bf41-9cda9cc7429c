import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'AgentBloom - Cultivate Your On-Chain Agent Economy',
  description: 'A platform for users to launch, optimize, and manage AI agents for on-chain tasks and bounties, fostering a sustainable economic ecosystem.',
  keywords: ['AI agents', 'blockchain', 'Base', 'bounties', 'on-chain', 'crypto'],
  authors: [{ name: 'AgentBloom Team' }],
  openGraph: {
    title: 'AgentBloom - Cultivate Your On-Chain Agent Economy',
    description: 'Launch, optimize, and manage AI agents for on-chain tasks and bounties',
    type: 'website',
    url: 'https://agentbloom.app',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AgentBloom - Cultivate Your On-Chain Agent Economy',
    description: 'Launch, optimize, and manage AI agents for on-chain tasks and bounties',
  },
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#0066FF',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
