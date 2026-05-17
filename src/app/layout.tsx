import { RootProvider } from 'fumadocs-ui/provider/next';
import './global.css';
import { Inter } from 'next/font/google';
import type { Metadata } from 'next';
import { PwaRegister } from '@/components/pwa-register';

const inter = Inter({
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'TypeScript Docs',
  description:
    'Modern TypeScript and Jest documentation with progressive web app support.',
  manifest: '/manifest.webmanifest',
  themeColor: '#3178c6',
  icons: {
    icon: [
      { url: '/icons/ts-192x192.svg', type: 'image/svg+xml', sizes: '192x192' },
      { url: '/icons/ts-512x512.svg', type: 'image/svg+xml', sizes: '512x512' },
    ],
    apple: [
      { url: '/icons/ts-180x180.svg', type: 'image/svg+xml', sizes: '180x180' },
    ],
    shortcut: ['/icons/ts-192x192.svg'],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'TS Docs',
  },
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={inter.className} suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <PwaRegister />
        <RootProvider>{children}</RootProvider>
      </body>
    </html>
  );
}
