import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { AuthProvider } from '@/components/auth-provider';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: 'EduConnect | Plataforma de Aprendizagem',
  description: 'Conectando estudantes e professores em uma comunidade de aprendizagem moderna.',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'EduConnect',
  },
  formatDetection: {
    telephone: false,
  },
  openGraph: {
    type: 'website',
    siteName: 'EduConnect',
    title: 'EduConnect | Plataforma de Aprendizagem',
    description: 'Conectando estudantes e professores em uma comunidade de aprendizagem moderna.',
  },
};

export const viewport: Viewport = {
  themeColor: '#2563EB',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: 'cover',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-AO" className={`${inter.variable}`}>
      <head>
        <link rel="apple-touch-icon" href="/icons/icon-192x192.png" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
      </head>
      <body className="font-sans antialiased text-slate-900 bg-[#F9F9F9]" suppressHydrationWarning>
        <AuthProvider>
          <div className="flex flex-col min-h-screen min-h-dvh">
            {children}
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}
