import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import clsx from "clsx";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Land Rover Defender - Capable of Great Things",
  description: "Explore the Land Rover Defender. Use the scroll to reveal the engineering masterpiece.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={clsx(inter.variable, "antialiased bg-background text-foreground")}>
        {children}
      </body>
    </html>
  );
}
