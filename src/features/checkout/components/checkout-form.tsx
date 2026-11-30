"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, type Path } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useCartStore, selectCartTotal } from "@/store/cart-store";
import { checkoutSchema, type CheckoutFormValues } from "../schema";
import { CheckoutStepper } from "./checkout-stepper";
import { ContactStep } from "./steps/contact-step";
import { ShippingStep } from "./steps/shipping-step";
import { PaymentStep } from "./steps/payment-step";
import { ReviewStep } from "./steps/review-step";

const STEP_FIELDS: Record<number, Path<CheckoutFormValues>[]> = {
  1: ["contact.fullName", "contact.email", "contact.phone"],
  2: [
    "shipping.address",
    "shipping.city",
    "shipping.state",
    "shipping.postalCode",
    "shipping.country",
  ],
  3: ["payment.cardName", "payment.cardNumber", "payment.expiry", "payment.cvc"],
};

const TOTAL_STEPS = 4;

export function CheckoutForm({ onOrderPlaced }: { onOrderPlaced?: () => void }) {
  const router = useRouter();
  const items = useCartStore((state) => state.items);
  const total = useCartStore(selectCartTotal);
  const clearCart = useCartStore((state) => state.clearCart);

  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    trigger,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    mode: "onBlur",
    defaultValues: {
      contact: { fullName: "", email: "", phone: "" },
      shipping: { address: "", city: "", state: "", postalCode: "", country: "" },
      payment: { cardName: "", cardNumber: "", expiry: "", cvc: "" },
    },
  });

  async function handleNext() {
    const fields = STEP_FIELDS[step];
    const isValid = await trigger(fields);
    if (isValid) setStep((s) => Math.min(TOTAL_STEPS, s + 1));
  }

  function handleBack() {
    setStep((s) => Math.max(1, s - 1));
  }

  async function onSubmit() {
    setIsSubmitting(true);
    // Simulated order placement — no real backend. A short delay stands in
    // for the network round trip so the loading state is observable in UI
    // tests and demos.
    await new Promise((resolve) => setTimeout(resolve, 1200));
    const orderId = `SP-${Math.floor(100000 + Math.random() * 900000)}`;
    // Mark the order placed before clearing the cart. CheckoutPage treats an
    // empty cart as "the shopper arrived with nothing" and sends them back to
    // /cart — that guard must not run for a cart we just emptied on purpose,
    // or it wins the race against the success-page navigation.
    onOrderPlaced?.();
    router.push(`/checkout/success?order=${orderId}`);
    clearCart();
  }

  return (
    <div className="mx-auto max-w-2xl">
      <CheckoutStepper currentStep={step} />

      <Card>
        <CardContent className="p-6">
          <form onSubmit={handleSubmit(onSubmit)}>
            {step === 1 && <ContactStep register={register} errors={errors} />}
            {step === 2 && <ShippingStep register={register} errors={errors} />}
            {step === 3 && <PaymentStep register={register} errors={errors} />}
            {step === 4 && <ReviewStep values={getValues()} items={items} total={total} />}

            <div className="mt-8 flex justify-between">
              <Button
                type="button"
                variant="outline"
                onClick={handleBack}
                disabled={step === 1 || isSubmitting}
              >
                Back
              </Button>

              {/* Continue and Place order are separate buttons. Swapping one
                  button from type="button" to type="submit" in the click
                  handler lets the browser submit the form with that same
                  click, which skips the review step. */}
              <div>
                <Button type="button" onClick={handleNext} hidden={step === TOTAL_STEPS}>
                  Continue
                </Button>
                <Button
                  type="submit"
                  hidden={step < TOTAL_STEPS}
                  disabled={isSubmitting || step < TOTAL_STEPS}
                >
                  {isSubmitting && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
                  Place order
                </Button>
              </div>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
