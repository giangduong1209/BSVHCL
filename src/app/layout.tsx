import type { Metadata } from 'next';
import { Playfair_Display, Outfit } from 'next/font/google';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import './globals.css';

const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin', 'vietnamese'],
  display: 'swap',
});

const outfit = Outfit({
  variable: '--font-outfit',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Hồn Việt Trong Tích Điệu - Bảo Tàng Số Cải Lương Nam Bộ',
  description: 'Khám phá kho tàng nghệ thuật sân khấu Cải lương và Đờn ca tài tử Nam Bộ. Hệ thống 20 Bài Bản Tổ, kho tàng tuồng tích cổ kính, biên niên sử các nghệ sĩ bậc tiền nhân, cùng trò chơi tương tác giữ nhịp vọng cổ.',
  keywords: 'Cải lương, Đờn ca tài tử, Bài bản tổ, Vọng cổ, Dạ cổ hoài lang, Tiếng trống Mê Linh, Cao Văn Lầu, Phùng Há, Viễn Châu, Thanh Nga, bảo tàng số cải lương',
  authors: [{ name: 'Hồn Việt Trong Tích Điệu' }],
};

export const viewport = {
  width: 'device-width',
  initialScale: 1.0,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${playfair.variable} ${outfit.variable}`}>
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;900&family=Playfair+Display:ital,wght@0,600;0,700;1,400&family=Outfit:wght@300;400;500;600;700&display=swap"
        />
      </head>
      <body className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
