import Header from '@/app/_components/Header';

import '@/app/_styles/globals.css';
import {Josefin_Sans} from 'next/font/google';

const josefin = Josefin_Sans({
  subsets: ['latin'],
  display: 'swap',
});

export const metadata = {
  title: {
    default: 'The Car Rental',
    template: '%s | The Car Rental',
  },
  icons: {
    icon: '/logo.png',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${josefin.className} 
              antialiased
              bg-skyice text-black
              min-h-screen 
              flex flex-col`}>
        <Header />
        <div className="flex-1 px-8 py-12">
          <main className="max-w-7xl mx-auto">
            {children}
          </main>
        </div>
        </body>
    </html>
  );
}





































































