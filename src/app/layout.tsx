import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { KindeProvider } from '@kinde-oss/kinde-auth-nextjs';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

import { Poppins } from 'next/font/google';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins', // optional but recommended
});


export const metadata: Metadata = {
  title: 'PizzaPalace - Fast Pizza Delivery',
  description: 'Order delicious pizza delivered fast to your doorstep',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={poppins.variable}>
        <KindeProvider>
          <Navbar />
          {children}
          <Footer />
        </KindeProvider>
      </body>
    </html>
  );
}