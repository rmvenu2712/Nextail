"use client";

import { Toaster } from "sonner";
import { MotionConfig } from "framer-motion";
import { ThemeProvider } from "./theme-provider";
import { Navbar } from "./navbar";
import { Footer } from "./footer";
import { CommandPalette } from "@/features/search/components/command-palette";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      {/* reducedMotion="user" makes every framer-motion animation in the
          tree respect the OS-level prefers-reduced-motion setting automatically. */}
      <MotionConfig reducedMotion="user">
        <Navbar />
        <main id="main-content" className="min-h-[calc(100vh-4rem)]">
          {children}
        </main>
        <Footer />
        <CommandPalette />
        <Toaster richColors closeButton position="bottom-right" />
      </MotionConfig>
    </ThemeProvider>
  );
}
