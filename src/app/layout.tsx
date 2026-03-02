import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DocuHarvest — AI Document Processor for Small Businesses",
  description:
    "Drop in invoices, receipts, or contracts — get clean spreadsheet data in seconds. Powered by AI.",
  openGraph: {
    title: "DocuHarvest — AI Document Processor",
    description:
      "Drop in invoices, receipts, or contracts — get clean spreadsheet data in seconds.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>{children}</body>
    </html>
  );
}
