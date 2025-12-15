import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = { title: "Masjid Dashboard", description: "Masjid Management Dashboard" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#0B0F2C]">{children}</body>
    </html>
  );
}
