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
  title: "Agentic Job Scout",
  description:
    "Realtime internet-searching AI agent sweeping top job boards with autonomous scoring and insights.",
  openGraph: {
    title: "Agentic Job Scout",
    description:
      "Live job intelligence with autonomous scoring and actionable insights for your career search.",
    url: "https://agentic-bb44b888.vercel.app",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Agentic Job Scout",
    description:
      "Realtime AI agent scanning job boards with custom scoring against your preferences.",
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
