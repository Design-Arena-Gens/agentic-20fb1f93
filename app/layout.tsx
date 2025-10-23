import type { Metadata } from "next";
import { Open_Sans } from "next/font/google";
import "./globals.css";

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: "CurrentGoals - Global Trends Analysis",
  description: "Analyze global trends, precautions, and future possibilities for a sustainable world.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${openSans.variable} antialiased font-sans`}
        style={{ fontSize: '16px' }}
      >
        {children}
      </body>
    </html>
  );
}
