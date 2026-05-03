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
  title: "Morning Brief · Meg Moore",
  description: "Daily intelligence for Meg Moore",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-black font-mono">
        <header className="border-b border-black px-6 py-4 flex items-center justify-between sticky top-0 bg-white z-10">
          <a href="/" className="flex items-center gap-2 hover:opacity-70 transition-opacity">
            <span className="text-[10px] tracking-widest uppercase text-gray-500">meg moore /</span>
            <span className="text-[10px] tracking-widest uppercase font-bold">morning brief</span>
          </a>
          <span className="text-[10px] text-gray-400 tracking-wide hidden sm:block">
            daily intelligence · chicago
          </span>
        </header>
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
