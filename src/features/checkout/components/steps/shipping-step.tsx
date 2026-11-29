import type { FieldErrors, UseFormRegister } from "react-hook-form";
import { FormField } from "../form-field";
import type { CheckoutFormValues } from "../../schema";

export function ShippingStep({
  register,
  errors,
}: {
  register: UseFormRegister<CheckoutFormValues>;
  errors: FieldErrors<CheckoutFormValues>;
}) {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-lg font-semibold">Shipping address</h2>
      <FormField
        id="shipping.address"
        label="Street address"
        error={errors.shipping?.address?.message}
        autoComplete="street-address"
        {...register("shipping.address")}
      />
      <div className="grid grid-cols-2 gap-4">
        <FormField
          id="shipping.city"
          label="City"
          error={errors.shipping?.city?.message}
          autoComplete="address-level2"
          {...register("shipping.city")}
        />
        <FormField
          id="shipping.state"
          label="State / Region"
          error={errors.shipping?.state?.message}
          autoComplete="address-level1"
          {...register("shipping.state")}
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <FormField
          id="shipping.postalCode"
          label="Postal code"
          error={errors.shipping?.postalCode?.message}
          autoComplete="postal-code"
          {...register("shipping.postalCode")}
        />
        <FormField
          id="shipping.country"
          label="Country"
          error={errors.shipping?.country?.message}
          autoComplete="country-name"
          {...register("shipping.country")}
        />
      </div>
    </div>
  );
}
