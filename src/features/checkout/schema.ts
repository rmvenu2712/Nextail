import { z } from "zod";

export const contactSchema = z.object({
  fullName: z.string().min(2, "Enter your full name"),
  email: z.string().email("Enter a valid email address"),
  phone: z
    .string()
    .min(7, "Enter a valid phone number")
    .regex(/^[\d\s+()-]+$/, "Phone number can only contain digits and + ( ) -"),
});

export const shippingSchema = z.object({
  address: z.string().min(5, "Enter your street address"),
  city: z.string().min(2, "Enter your city"),
  state: z.string().min(2, "Enter your state or region"),
  postalCode: z.string().min(3, "Enter a valid postal code"),
  country: z.string().min(2, "Select your country"),
});

export const paymentSchema = z.object({
  cardName: z.string().min(2, "Enter the name on the card"),
  cardNumber: z.string().regex(/^\d{16}$/, "Card number must be exactly 16 digits"),
  expiry: z.string().regex(/^(0[1-9]|1[0-2])\/\d{2}$/, "Use MM/YY format"),
  cvc: z.string().regex(/^\d{3,4}$/, "CVC must be 3 or 4 digits"),
});

export const checkoutSchema = z.object({
  contact: contactSchema,
  shipping: shippingSchema,
  payment: paymentSchema,
});

export type ContactFormValues = z.infer<typeof contactSchema>;
export type ShippingFormValues = z.infer<typeof shippingSchema>;
export type PaymentFormValues = z.infer<typeof paymentSchema>;
export type CheckoutFormValues = z.infer<typeof checkoutSchema>;
