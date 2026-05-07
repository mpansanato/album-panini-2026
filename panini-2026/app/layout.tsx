import type { Metadata, Viewport } from 'next';
import './globals.css';
import NavBar from '@/components/NavBar';
import ServiceWorkerRegistrar from '@/components/ServiceWorkerRegistrar';

export const metadata: Metadata = {
  title: 'Álbum Panini – Copa 2026',
  description: 'Controle sua coleção de figurinhas do Álbum Panini Copa do Mundo FIFA 2026',
  manifest: '/manifest.json',
  icons: {
    icon: '/favicon.png',
    apple: '/apple-icon.png',
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Panini 2026',
    startupImage: '/apple-icon.png',
  },
};

export const viewport: Viewport = {
  themeColor: '#1d4ed8',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="bg-gray-50 min-h-screen pb-20">
        <main className="max-w-2xl mx-auto px-4 pt-6">
          {children}
        </main>
        <NavBar />
        <ServiceWorkerRegistrar />
      </body>
    </html>
  );
}
