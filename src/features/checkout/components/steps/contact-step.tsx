import type { FieldErrors, UseFormRegister } from "react-hook-form";
import { FormField } from "../form-field";
import type { CheckoutFormValues } from "../../schema";

export function ContactStep({
  register,
  errors,
}: {
  register: UseFormRegister<CheckoutFormValues>;
  errors: FieldErrors<CheckoutFormValues>;
}) {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-lg font-semibold">Contact information</h2>
      <FormField
        id="contact.fullName"
        label="Full name"
        error={errors.contact?.fullName?.message}
        autoComplete="name"
        {...register("contact.fullName")}
      />
      <FormField
        id="contact.email"
        label="Email"
        type="email"
        error={errors.contact?.email?.message}
        autoComplete="email"
        {...register("contact.email")}
      />
      <FormField
        id="contact.phone"
        label="Phone"
        type="tel"
        error={errors.contact?.phone?.message}
        autoComplete="tel"
        {...register("contact.phone")}
      />
    </div>
  );
}
