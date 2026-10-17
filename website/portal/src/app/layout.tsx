import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans', weight: ['400', '500', '600', '700'] });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' });

export const metadata: Metadata = {
  title: {
    default: 'Amber Flow — Team Portal',
    template: 'Amber Flow Portal',
  },
  description: 'Internal workspace for the Amber Flow Studio team.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark ${inter.variable} ${mono.variable}`}>
      <body className="bg-[#09090b] text-[#fafafa] font-sans min-h-screen antialiased selection:bg-[#fafafa]/15 selection:text-[#fafafa]">
        {children}
      </body>
    </html>
  );
}
