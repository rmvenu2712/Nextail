import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

interface SuccessPageProps {
  searchParams: Promise<{ order?: string }>;
}

export default async function CheckoutSuccessPage({ searchParams }: SuccessPageProps) {
  const { order } = await searchParams;

  return (
    <div className="mx-auto flex max-w-xl flex-col items-center gap-4 px-4 py-24 text-center">
      <CheckCircle2 className="text-primary size-12" aria-hidden="true" />
      <h1 className="text-2xl font-semibold">Order placed!</h1>
      {order && (
        <p className="text-muted-foreground">
          Your order <span className="text-foreground font-medium">{order}</span> has been
          confirmed. This is a demo checkout — no real order was created.
        </p>
      )}
      <Link href="/products" className={buttonVariants()}>
        Continue shopping
      </Link>
    </div>
  );
}
