import { Space_Grotesk, Inter } from 'next/font/google';
import './globals.scss';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata = {
  title: 'Ridam Satkar — Engineer, Developer, Graphic Designer & Freelancer',
  description:
    'Futuristic editorial portfolio of Ridam Satkar — blending engineering precision, creative development, and bold graphic design.',
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable}`}
    >
      <body>
        <noscript>
          <style>{`.preloader-root { display: none !important; } body { overflow: auto !important; height: auto !important; }`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
