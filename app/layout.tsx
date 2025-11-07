import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
// import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Pretendard 폰트 설정 (폰트 파일 준비 후 활성화)
// const pretendard = localFont({
//   src: "../public/fonts/PretendardVariable.woff2",
//   variable: "--font-pretendard",
//   weight: "45 920",
// });

export const metadata: Metadata = {
  title: "휘신 | IT 솔루션 & 프로그래밍 교육",
  description: "시스템 통합부터 프로그래밍 교육까지, 혁신적인 IT 솔루션과 교육 서비스를 제공합니다.",
  keywords: ["SI", "시스템통합", "프로그래밍강의", "과외", "소프트웨어개발", "IT컨설팅"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased flex flex-col min-h-screen`}
      >
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
