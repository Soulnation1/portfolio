import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { SmoothScrollProvider } from "@/components/animations/SmoothScrollProvider";
import MagneticButtons from "@/components/animations/MagneticButtons";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ogundare Ayodeji | Software Engineer",
  description: "Portfolio of Ogundare Ayodeji - Software Engineer (Frontend, Backend and Mobile)",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable}`}>
      <body className="min-h-screen bg-stone-50 text-stone-950 antialiased">
        <SmoothScrollProvider>
          <MagneticButtons />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
