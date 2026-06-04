import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VaporShield",
  description: "VaporShield — Real-time monitoring and alerts platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
