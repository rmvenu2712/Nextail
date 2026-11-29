"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function DashboardError({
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
      <h1 className="text-2xl font-semibold">Couldn&apos;t load the dashboard</h1>
      <p className="text-muted-foreground">
        Failed to fetch analytics data. This is usually temporary.
      </p>
      <Button onClick={reset}>Try again</Button>
    </div>
  );
}
