import type { Metadata } from "next";
import { Noto_Serif_JP, Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const notoSerif = Noto_Serif_JP({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

const notoSans = Noto_Sans_JP({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "そらかぜBase | 旧小学校を新たな拠点へ",
  description: "栃木県塩谷町の旧船生西小学校がスカイモビリティ・ビジネス・滞在の地域拠点「そらかぜBase」へ生まれ変わります。",
  keywords: ["そらかぜ", "スカイモビリティ", "ドローン", "塩谷町", "旧小学校"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${notoSans.variable} ${notoSerif.variable} h-full scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-white text-gray-700">
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
