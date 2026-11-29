import { formatPrice } from "@/lib/utils";
import type { CartLineItem } from "@/types";
import type { CheckoutFormValues } from "../../schema";

export function ReviewStep({
  values,
  items,
  total,
}: {
  values: CheckoutFormValues;
  items: CartLineItem[];
  total: number;
}) {
  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-lg font-semibold">Review your order</h2>

      <section aria-labelledby="review-items-heading">
        <h3 id="review-items-heading" className="text-muted-foreground mb-2 text-sm font-medium">
          Items
        </h3>
        <ul className="divide-border border-border divide-y rounded-xl border">
          {items.map((item) => (
            <li key={item.productId} className="flex justify-between gap-4 p-3 text-sm">
              <span className="line-clamp-1">
                {item.title} × {item.quantity}
              </span>
              <span className="shrink-0 font-medium">
                {formatPrice(item.price * item.quantity)}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-2 flex justify-between text-sm font-semibold">
          <span>Total</span>
          <span>{formatPrice(total)}</span>
        </p>
      </section>

      <section aria-labelledby="review-contact-heading">
        <h3 id="review-contact-heading" className="text-muted-foreground mb-2 text-sm font-medium">
          Contact
        </h3>
        <p className="text-sm">{values.contact.fullName}</p>
        <p className="text-muted-foreground text-sm">{values.contact.email}</p>
        <p className="text-muted-foreground text-sm">{values.contact.phone}</p>
      </section>

      <section aria-labelledby="review-shipping-heading">
        <h3 id="review-shipping-heading" className="text-muted-foreground mb-2 text-sm font-medium">
          Shipping to
        </h3>
        <p className="text-sm">
          {values.shipping.address}, {values.shipping.city}, {values.shipping.state}{" "}
          {values.shipping.postalCode}, {values.shipping.country}
        </p>
      </section>

      <section aria-labelledby="review-payment-heading">
        <h3 id="review-payment-heading" className="text-muted-foreground mb-2 text-sm font-medium">
          Payment
        </h3>
        <p className="text-sm">
          {values.payment.cardName} · Card ending in {values.payment.cardNumber.slice(-4)}
        </p>
      </section>
    </div>
  );
}
