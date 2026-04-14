import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "易AI - 智能易经占卜",
  description: "融合千年易经智慧与现代AI技术，为您解读命运的启示",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
