import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Mono, Patrick_Hand } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const casualDisplay = Patrick_Hand({
  variable: "--font-casual-display",
  subsets: ["latin"],
  weight: ["400"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Developer Portfolio | Premium Frontend Architect",
  description:
    "Award-winning developer portfolio showcasing cinematic animations and modern UI design. Frontend architect and React engineer specializing in premium interactive experiences.",
  keywords: ["developer", "portfolio", "frontend", "react", "next.js", "ui/ux"],
  authors: [{ name: "Your Name" }],
  openGraph: {
    title: "Developer Portfolio | Premium Frontend Architect",
    description: "Award-winning developer portfolio with cinematic animations",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} ${casualDisplay.variable} ${spaceMono.variable} antialiased bg-black text-white overflow-x-hidden`}
      >
        {children}
      </body>
    </html>
  );
}
