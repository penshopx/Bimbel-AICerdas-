import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import FloatingChatbot from "@/components/FloatingChatbot";
import ThemeProvider from "@/components/ThemeProvider";
import ThemeToggle from "@/components/ThemeToggle";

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
    "Aplikasi bimbingan belajar adaptif untuk TK, SD, SMP, SMA, SMK dengan Chatbot Agentic Multi-Agent. Fokus Matematika, Fisika, Kimia, Biologi.",
  keywords: [
    "bimbingan belajar",
    "chatbot AI",
    "multi-agent",
    "matematika",
    "fisika",
    "kimia",
    "biologi",
    "TK",
    "SD",
    "SMP",
    "SMA",
    "SMK",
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
        <ThemeProvider>
          {children}
          <FloatingChatbot />
          <ThemeToggle />
        </ThemeProvider>
      </body>
    </html>
  );
}
