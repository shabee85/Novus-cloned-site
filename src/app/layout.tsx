import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Novus Technologies | Managed IT, Cloud & Cybersecurity",
  description:
    "Enterprise-grade Managed IT Services, Cloud Solutions, and Cybersecurity for modern businesses. 24/7 operations with 99.99% uptime SLA.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
