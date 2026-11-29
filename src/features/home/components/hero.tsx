"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="border-border relative overflow-hidden border-b">
      <div className="from-primary/10 pointer-events-none absolute inset-0 bg-gradient-to-br via-transparent to-transparent" />
      <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 py-24 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="border-border bg-card text-muted-foreground inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm"
        >
          <Sparkles className="text-primary size-3.5" aria-hidden="true" />
          New arrivals every week
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl"
        >
          Shop smarter with <span className="text-primary">ShopPulse</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-muted-foreground max-w-xl text-lg"
        >
          A curated storefront with real-time analytics, built to show off modern rendering,
          testing, and accessibility practices.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col gap-3 sm:flex-row"
        >
          <Link href="/products" className={buttonVariants({ size: "lg" })}>
            Browse products
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <Link href="/dashboard" className={buttonVariants({ size: "lg", variant: "outline" })}>
            View dashboard
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
