import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cron Expression Builder",
  description: "Visual cron schedule constructor with human-readable translations and next-run previews",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="antialiased">
      <body className="min-h-screen font-archivo">{children}</body>
    </html>
  );
}