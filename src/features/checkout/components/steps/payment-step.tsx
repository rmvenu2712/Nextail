import type { FieldErrors, UseFormRegister } from "react-hook-form";
import { FormField } from "../form-field";
import type { CheckoutFormValues } from "../../schema";

export function PaymentStep({
  register,
  errors,
}: {
  register: UseFormRegister<CheckoutFormValues>;
  errors: FieldErrors<CheckoutFormValues>;
}) {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-lg font-semibold">Payment details</h2>
      <p className="text-muted-foreground text-sm">
        This is a demo checkout — no real payment is processed and no card data leaves your browser.
      </p>
      <FormField
        id="payment.cardName"
        label="Name on card"
        error={errors.payment?.cardName?.message}
        autoComplete="cc-name"
        {...register("payment.cardName")}
      />
      <FormField
        id="payment.cardNumber"
        label="Card number"
        inputMode="numeric"
        placeholder="4242424242424242"
        error={errors.payment?.cardNumber?.message}
        autoComplete="cc-number"
        {...register("payment.cardNumber")}
      />
      <div className="grid grid-cols-2 gap-4">
        <FormField
          id="payment.expiry"
          label="Expiry (MM/YY)"
          placeholder="04/28"
          error={errors.payment?.expiry?.message}
          autoComplete="cc-exp"
          {...register("payment.expiry")}
        />
        <FormField
          id="payment.cvc"
          label="CVC"
          inputMode="numeric"
          placeholder="123"
          error={errors.payment?.cvc?.message}
          autoComplete="cc-csc"
          {...register("payment.cvc")}
        />
      </div>
    </div>
  );
}
