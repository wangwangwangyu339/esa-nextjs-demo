import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ESA Next.js Demo",
  description: "Minimal Next.js demo deployed on Aliyun ESA Pages",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}