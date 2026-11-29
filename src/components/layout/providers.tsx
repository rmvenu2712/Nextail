"use client";

import { Toaster } from "sonner";
import { ThemeProvider } from "./theme-provider";
import { Navbar } from "./navbar";
import { Footer } from "./footer";
import { CommandPalette } from "@/features/search/components/command-palette";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <Navbar />
      <main id="main-content" className="min-h-[calc(100vh-4rem)]">
        {children}
      </main>
      <Footer />
      <CommandPalette />
      <Toaster richColors closeButton position="bottom-right" />
    </ThemeProvider>
  );
}
