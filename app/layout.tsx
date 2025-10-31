import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "List Management",
  description:
    "A list management interface that allows users to view, add, edit, and delete items.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} antialiased flex flex-col items-center justify-start w-screen h-screen overflow-x-hidden p-10`}
      >
        {children}
      </body>
    </html>
  );
}
