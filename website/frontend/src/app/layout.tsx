import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/ui/ThemeProvider';
import { SmoothScrollProvider } from '@/components/layout/SmoothScrollProvider';
import { Navbar } from '@/components/layout/Navbar';
import { CustomCursor } from '@/components/ui/CustomCursor';
import { GrainOverlay } from '@/components/ui/GrainOverlay';
import { LoadingScreen } from '@/components/ui/LoadingScreen';
import { AuthProvider } from '@/context/AuthContext';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans', weight: ['400', '500', '600', '700'] });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' });

export const metadata: Metadata = {
  title: {
    default: 'AMBER FLOW',
    template: 'AMBER FLOW',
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
    title: 'Amber Flow',
    description: 'Independent digital studio in India building fast websites, mobile apps, and practical AI automations.',
    url: 'https://amberflow.studio',
    siteName: 'Amber Flow',
    type: 'website',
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
    <html lang="en" className={`dark ${inter.variable} ${mono.variable}`}>
      <body className="bg-[#09090b] text-[#fafafa] font-sans min-h-screen flex flex-col antialiased selection:bg-[#fafafa]/15 selection:text-[#fafafa]">
        <ThemeProvider attribute="class" defaultTheme="dark" forcedTheme="dark">
          <AuthProvider>
            <SmoothScrollProvider>
              <LoadingScreen />
              <GrainOverlay />
              <CustomCursor />
              <Navbar />
              <main className="flex-grow flex flex-col">{children}</main>
            </SmoothScrollProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
