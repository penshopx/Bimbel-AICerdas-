import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CerdasAI - Bimbingan Belajar Multi-Agent",
  description:
    "Aplikasi bimbingan belajar adaptif untuk SD, SMP, SMA dengan arsitektur Multi-Agent AI. Fokus mata pelajaran eksakta: Matematika, Fisika, Kimia, Biologi.",
  keywords: [
    "bimbingan belajar",
    "AI tutor",
    "multi-agent",
    "matematika",
    "fisika",
    "kimia",
    "biologi",
    "SD",
    "SMP",
    "SMA",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
