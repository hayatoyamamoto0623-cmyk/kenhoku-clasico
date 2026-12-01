import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://kenhoku-classico.com'),
  title: '県北クラシコ｜この街に、サッカーという文化を。',
  description: '大分県北を舞台に、中津東高校と柳ヶ浦高校が激突する高校サッカーイベント「県北クラシコ」の公式サイト。',
  keywords: ['県北クラシコ', '高校サッカー', '中津東高校', '柳ヶ浦高校', '大分県北', 'サッカーイベント'],
  alternates: { canonical: '/' },
  robots: { index: true, follow: true },
  icons: { icon: '/favicon.svg' },
  openGraph: {
    title: '県北クラシコ｜この街に、サッカーという文化を。',
    description: '試合から、文化へ。大分県北の夏を熱くする高校サッカーダービー。',
    url: 'https://kenhoku-classico.com',
    siteName: '県北クラシコ',
    locale: 'ja_JP',
    type: 'website',
    images: [{ url: '/og.png', width: 900, height: 472, alt: 'KENHOKU CLASSICO' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: '県北クラシコ｜この街に、サッカーという文化を。',
    description: '試合から、文化へ。大分県北の夏を熱くする高校サッカーダービー。',
    images: ['/og.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
