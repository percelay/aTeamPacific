import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "@/styles/globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "A Team Pacific Roofing, Inc. | Commercial Roofing Contractor",
  description:
    "Nothing Beats a TEAM! Proudly serving Hawaii, Guam, Palau, the Marshall Islands, and Alaska for over 23 years. Commercial roofing installation, repair, and maintenance.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
