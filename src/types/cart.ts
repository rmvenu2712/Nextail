export interface CartLineItem {
  productId: number;
  title: string;
  price: number;
  thumbnail: string;
  quantity: number;
  stock: number;
}

export interface CheckoutContactInfo {
  fullName: string;
  email: string;
  phone: string;
}

export interface CheckoutShippingInfo {
  address: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface CheckoutPaymentInfo {
  cardName: string;
  cardNumber: string;
  expiry: string;
  cvc: string;
}

export interface CheckoutFormValues {
  contact: CheckoutContactInfo;
  shipping: CheckoutShippingInfo;
  payment: CheckoutPaymentInfo;
}
