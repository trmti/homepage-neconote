import type { Metadata } from "next";
import { Noto_Sans_JP } from "next/font/google";
import "./globals.css";

const notoSansJP = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "証人代行サービス｜ねこのて行政書士事務所｜浜松市",
  description:
    "浜松市のねこのて行政書士事務所が婚姻届・離婚届・養子縁組届の証人2名分の署名を代行。国家資格者が対応するため守秘義務も安心。最短3分で完了、税込8,800円から。",
  keywords:
    "浜松 証人代行, 浜松 離婚届 証人, 浜松 婚姻届 証人, 証人 署名代行, 養子縁組 証人, ねこのて行政書士事務所",
  openGraph: {
    title: "証人代行サービス｜ねこのて行政書士事務所｜浜松市",
    description:
      "婚姻届・離婚届・養子縁組届の証人2名分の署名を代行。国家資格者が対応するため守秘義務も安心。",
    locale: "ja_JP",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className={`${notoSansJP.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
