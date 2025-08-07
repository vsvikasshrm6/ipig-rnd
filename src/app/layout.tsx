// app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SharedProvider } from './SharedContext';

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "IPIG Graphing",
  description: "IPIG Data Viewing Interface",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
      <link rel="icon" href=".//favicon.ico" sizes="any" />
        </head>
      <body className={inter.className}>
        <SharedProvider>{children}</SharedProvider>
      </body>
    </html>
  );
}