import type { Metadata } from "next";
import { Geist, Noto_Serif_KR } from "next/font/google";
import { Playfair_Display } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
});

const notoSerifKR = Noto_Serif_KR({
  variable: "--font-korean-serif",
  subsets: ["latin"],
  weight: ["700", "900"],
});

export const metadata: Metadata = {
  title: "Brewly — 프리미엄 스페셜티 원두 정기 구독",
  description: "매주 화요일, 갓 볶은 스페셜티 원두를 집 앞으로. Brewly와 함께 매일 아침을 특별하게.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${geistSans.variable} ${playfair.variable} ${notoSerifKR.variable}`}>
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
