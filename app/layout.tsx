import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "就活ポートフォリオ | 山田 太郎",
  description: "学生向けの就活ポートフォリオサイト（Next.js + Vercel）"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
