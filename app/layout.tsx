import type {Metadata} from "next";

import {Geist} from "next/font/google";
import {Analytics} from "@vercel/analytics/react";
import {SpeedInsights} from "@vercel/speed-insights/next";

import Header from "@/components/header";
import Footer from "@/components/footer";
import Providers from "@/components/providers";
import ScrollCue from "@/components/scroll-cue";
import ScrollReset from "@/components/scroll-reset";
import {cn} from "@/lib/utils";

import "./globals.css";
import React from "react";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });

export const metadata: Metadata = {
  title: {
    default: "Varun Sharma | Portfolio",
    template: "Varun Sharma | %s",
  },
  description:
    "Varun Sharma, Software Development Engineer focused on Backend and Full-Stack systems",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("font-sans", geist.variable)}>
      <body className="relative flex min-h-screen flex-col bg-background text-foreground antialiased">
        <Providers>
          <Header />
          <main className="mx-auto w-full max-w-5xl flex-1 px-5 pt-20 pb-20 sm:px-8 sm:pt-24">
            {children}
          </main>
          <Footer />
          <ScrollCue />
          <ScrollReset />
        </Providers>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
