import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans', weight: ['400', '500', '600', '700'] });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' });

export const metadata: Metadata = {
  title: {
    default: 'Amber Flow — Team & Operations Portal',
    template: '%s · Amber Flow Portal',
  },
  description: 'Internal operations, admin control room, and delivery workbench for Amber Flow Studio.',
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
    <html lang="en" className={`${inter.variable} ${mono.variable}`}>
      <body className="bg-[#F8EEE8] text-[#333333] font-sans min-h-screen antialiased selection:bg-[#FF5400] selection:text-[#FDF8F5]">
        {children}
      </body>
    </html>
  );
}
