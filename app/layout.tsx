import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import { Suspense } from "react";
import ScrollToHash from "./components/ScrollToHash";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Kalika Tuition | Stress to Success",
  description: "Kalika Tuition helps students move from study stress to confidence with personal attention, focused learning, concept clarity, and a 100% scholarship opportunity.",
  icons: {
    icon: [
      { url: "/favicon-k.png", type: "image/png" },
    ],
    shortcut: "/favicon-k.png",
    apple: "/favicon-k.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} antialiased`}
      >
        <Suspense fallback={null}>
          <ScrollToHash />
        </Suspense>
        {children}
      </body>
    </html>
  );
}
