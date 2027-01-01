import PageTransition from '@/components/motion/PageTransition';
import './globals.scss';

export const metadata = {
  title: {
    default: "Home - Ridam's Portfolio",
    template: "%s - Ridam's Portfolio",
  },
  description:
    'Futuristic editorial portfolio of Ridam Satkar — blending engineering precision, creative development, and bold graphic design.',
  icons: {
    icon: [
      { url: '/icon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    shortcut: ['/icon-32.png'],
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap"
        />
      </head>
      <body>
        <noscript>
          <style>{`.preloader-root { display: none !important; } body { overflow: auto !important; height: auto !important; }`}</style>
        </noscript>
        <PageTransition />
        {children}
      </body>
    </html>
  );
}
