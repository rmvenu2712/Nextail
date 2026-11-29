"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function ProductError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div
      role="alert"
      className="mx-auto flex max-w-xl flex-col items-center gap-4 px-4 py-24 text-center"
    >
      <h1 className="text-2xl font-semibold">Couldn&apos;t load this product</h1>
      <p className="text-muted-foreground">Something went wrong while fetching this product.</p>
      <Button onClick={reset}>Try again</Button>
    </div>
  );
}
