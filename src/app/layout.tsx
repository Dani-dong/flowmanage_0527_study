import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI-Easy-Guide | AI 입문자를 위한 가이드 및 팁 공유 플랫폼",
  description:
    "초보자도 쉽게 따라 할 수 있는 카테고리별 AI 툴 탐색, 단계별 실전 가이드, 그리고 집단지성 기반의 팁 공유 게시판을 제공합니다.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full antialiased">
      <head>
        {/* Load Inter font and Material Symbols via CDN to prevent offline build issues */}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&amp;display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-on-background">
        {children}
      </body>
    </html>
  );
}
