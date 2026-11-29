import type { Metadata } from "next";
import { Lato, Geist_Mono } from "next/font/google";
import type { ReactNode } from "react";

import { ThemeSync } from "@/components/theme-sync";
import { SplashScreen } from "@/components/splash-screen";
import { getSiteContent } from "@/content";

import "./globals.css";

const lato = Lato({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getSiteContent();
  return {
    title: settings.siteTitle,
    description: settings.siteDescription,
    // Falls back to app/favicon.ico when no favicon is set in the Studio.
    ...(settings.favicon && { icons: { icon: settings.favicon.src } }),
  };
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang='en'
      suppressHydrationWarning
      className={`${lato.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        {/* Applies the saved (or system) theme before first paint to avoid a flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("theme");if(t==="dark"||(t!=="light"&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}try{if(sessionStorage.getItem("splashSeen"))document.documentElement.dataset.splash="off"}catch(e){}`,
          }}
        />
      </head>
      <body className='min-h-full flex flex-col'>
        <ThemeSync />
        <SplashScreen />
        {children}
      </body>
    </html>
  );
}
