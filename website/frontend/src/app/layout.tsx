import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { SmoothScrollProvider } from '@/components/layout/SmoothScrollProvider';
import { Navbar } from '@/components/layout/Navbar';
import { CustomCursor } from '@/components/ui/CustomCursor';
import { GrainOverlay } from '@/components/ui/GrainOverlay';
import { LoadingScreen } from '@/components/ui/LoadingScreen';
import { AuthProvider } from '@/context/AuthContext';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans', weight: ['400', '500', '600', '700'] });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' });

export const metadata: Metadata = {
  metadataBase: new URL('https://amberflow.space'),
  title: {
    default: 'Amber Flow — Custom Websites, Apps & AI Automations',
    template: '%s | Amber Flow',
  },
  description:
    'Independent digital engineering studio based in India. We design and build fast custom websites, mobile apps, and practical AI automations for ambitious brands worldwide.',
  keywords: [
    'Web Development Studio India',
    'Custom Next.js Development',
    'Mobile App Development',
    'AI Automation & Agents',
    'UI/UX Design Studio',
    'Performance Web Engineering',
  ],
  authors: [{ name: 'Amber Flow Studio' }],
  openGraph: {
    title: 'Amber Flow — Custom Websites, Apps & AI Automations',
    description: 'Independent digital studio in India building fast websites, mobile apps, and practical AI automations.',
    url: 'https://amberflow.space',
    siteName: 'Amber Flow',
    type: 'website',
    images: [
      {
        url: '/icon.png',
        width: 512,
        height: 512,
        alt: 'Amber Flow Studio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Amber Flow — Custom Websites, Apps & AI Automations',
    description: 'Independent digital studio in India building fast websites, mobile apps, and practical AI automations.',
    images: ['/icon.png'],
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/icon.png', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: '/icon.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`}>
      <body className="bg-[#F8EEE8] text-[#333333] font-sans min-h-screen flex flex-col antialiased selection:bg-[#FF5400] selection:text-[#171717]">
        <AuthProvider>
          <SmoothScrollProvider>
            <LoadingScreen />
            <GrainOverlay />
            <CustomCursor />
            <Navbar />
            <main className="flex-grow flex flex-col">{children}</main>
          </SmoothScrollProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
