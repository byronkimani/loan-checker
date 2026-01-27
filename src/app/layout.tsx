import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "LoanTracker - Check Your Loan Application Status",
  description:
    "Easily check your loan application status by entering your phone number or application ID. Get instant updates on your loan approval, documents required, and disbursement dates.",
  keywords: [
    "loan status",
    "loan application",
    "loan checker",
    "application status",
  ],
  authors: [{ name: "Byron" }],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#2563eb",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}
