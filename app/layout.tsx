import { ThemeProvider } from "@/components/theme-provider";
import { JetBrains_Mono, Roboto } from "next/font/google";
import "./globals.css";
import { Metadata } from "next";
import { ReactNode } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileNav from "@/components/MobileNav";
import { HighlightTheme } from "@/components/HighlightTheme";
import { Toaster } from "sonner";
import { ScrollProgress } from "@/components/scroll-progress";
import { profile } from "@/data/site";

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: {
    default: profile.name,
    template: `%s | ${profile.name}`,
  },
  description: profile.tagline,
};

const jetbrainsMono = JetBrains_Mono({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains",
});

const roboto = Roboto({
  weight: ["300", "400", "500", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-roboto",
});

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${jetbrainsMono.variable} ${roboto.variable} antialiased`}
        suppressHydrationWarning
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <HighlightTheme />
          <div className="min-h-screen bg-background text-foreground flex flex-col">
            <Header />
            <main className="flex-1 pt-[57px]">{children}</main>
            <Footer />
          </div>
          <MobileNav />
          <Toaster position="top-center" />
          <ScrollProgress />
        </ThemeProvider>
      </body>
    </html>
  );
}
