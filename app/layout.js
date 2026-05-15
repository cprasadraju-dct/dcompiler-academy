import './globals.css';
import { Inter } from 'next/font/google';
import CookieConsent from '@/components/CookieConsent';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'DCompiler Academy - Master Programming, Build Your Career',
  description:
    'Hands-on training in C, C++, Java, SQL, Web Development, and Mobile App Development. Learn from industry experts and become job-ready.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}
