import PageTransition from '@/components/motion/PageTransition';
import './globals.scss';

export const metadata = {
  title: 'Ridam Satkar — Engineer, Developer, Graphic Designer & Freelancer',
  description:
    'Futuristic editorial portfolio of Ridam Satkar — blending engineering precision, creative development, and bold graphic design.',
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
