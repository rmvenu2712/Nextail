import { contactSchema, paymentSchema, shippingSchema, checkoutSchema } from "./schema";

describe("contactSchema", () => {
  const valid = { fullName: "Jane Doe", email: "jane@example.com", phone: "555-123-4567" };

  it("accepts valid contact info", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });

  it("rejects a name that is too short", () => {
    const result = contactSchema.safeParse({ ...valid, fullName: "J" });
    expect(result.success).toBe(false);
  });

  it("rejects an invalid email", () => {
    const result = contactSchema.safeParse({ ...valid, email: "not-an-email" });
    expect(result.success).toBe(false);
  });

  it("rejects a phone number with letters", () => {
    const result = contactSchema.safeParse({ ...valid, phone: "555-ABC-1234" });
    expect(result.success).toBe(false);
  });
});

describe("shippingSchema", () => {
  const valid = {
    address: "123 Main St",
    city: "Springfield",
    state: "IL",
    postalCode: "62704",
    country: "USA",
  };

  it("accepts valid shipping info", () => {
    expect(shippingSchema.safeParse(valid).success).toBe(true);
  });

  it("rejects a missing address", () => {
    expect(shippingSchema.safeParse({ ...valid, address: "" }).success).toBe(false);
  });
});

describe("paymentSchema", () => {
  const valid = {
    cardName: "Jane Doe",
    cardNumber: "4242424242424242",
    expiry: "04/28",
    cvc: "123",
  };

  it("accepts valid payment info", () => {
    expect(paymentSchema.safeParse(valid).success).toBe(true);
  });

  it("rejects a card number that isn't 16 digits", () => {
    expect(paymentSchema.safeParse({ ...valid, cardNumber: "4242" }).success).toBe(false);
  });

  it("rejects an expiry not in MM/YY format", () => {
    expect(paymentSchema.safeParse({ ...valid, expiry: "2028-04" }).success).toBe(false);
  });

  it("rejects an invalid month in expiry", () => {
    expect(paymentSchema.safeParse({ ...valid, expiry: "13/28" }).success).toBe(false);
  });

  it("rejects a cvc with letters", () => {
    expect(paymentSchema.safeParse({ ...valid, cvc: "12a" }).success).toBe(false);
  });
});

describe("checkoutSchema", () => {
  it("accepts a fully valid checkout payload", () => {
    const result = checkoutSchema.safeParse({
      contact: { fullName: "Jane Doe", email: "jane@example.com", phone: "5551234567" },
      shipping: {
        address: "123 Main St",
        city: "Springfield",
        state: "IL",
        postalCode: "62704",
        country: "USA",
      },
      payment: {
        cardName: "Jane Doe",
        cardNumber: "4242424242424242",
        expiry: "04/28",
        cvc: "123",
      },
    });
    expect(result.success).toBe(true);
  });

  it("rejects a payload missing an entire section", () => {
    const result = checkoutSchema.safeParse({
      contact: { fullName: "Jane Doe", email: "jane@example.com", phone: "5551234567" },
    });
    expect(result.success).toBe(false);
  });
});
