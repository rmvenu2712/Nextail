import { useCartStore, selectCartCount, selectCartTotal } from "./cart-store";

const baseItem = {
  productId: 1,
  title: "Essence Mascara",
  price: 10,
  thumbnail: "/thumb.png",
  stock: 5,
};

describe("cart-store", () => {
  beforeEach(() => {
    useCartStore.setState({ items: [] });
  });

  it("starts empty", () => {
    expect(useCartStore.getState().items).toEqual([]);
  });

  it("adds a new item with default quantity 1", () => {
    useCartStore.getState().addItem(baseItem);
    const { items } = useCartStore.getState();
    expect(items).toHaveLength(1);
    expect(items[0]).toMatchObject({ productId: 1, quantity: 1 });
  });

  it("adds an item with a specified quantity", () => {
    useCartStore.getState().addItem(baseItem, 3);
    expect(useCartStore.getState().items[0].quantity).toBe(3);
  });

  it("increments quantity when adding an existing item again", () => {
    useCartStore.getState().addItem(baseItem, 2);
    useCartStore.getState().addItem(baseItem, 1);
    expect(useCartStore.getState().items).toHaveLength(1);
    expect(useCartStore.getState().items[0].quantity).toBe(3);
  });

  it("caps quantity at the item's stock when adding", () => {
    useCartStore.getState().addItem(baseItem, 10);
    expect(useCartStore.getState().items[0].quantity).toBe(baseItem.stock);
  });

  it("removes an item by productId", () => {
    useCartStore.getState().addItem(baseItem);
    useCartStore.getState().removeItem(1);
    expect(useCartStore.getState().items).toHaveLength(0);
  });

  it("updates quantity with setQuantity", () => {
    useCartStore.getState().addItem(baseItem);
    useCartStore.getState().setQuantity(1, 4);
    expect(useCartStore.getState().items[0].quantity).toBe(4);
  });

  it("caps setQuantity at stock", () => {
    useCartStore.getState().addItem(baseItem);
    useCartStore.getState().setQuantity(1, 99);
    expect(useCartStore.getState().items[0].quantity).toBe(baseItem.stock);
  });

  it("removes the item when setQuantity is called with 0 or less", () => {
    useCartStore.getState().addItem(baseItem);
    useCartStore.getState().setQuantity(1, 0);
    expect(useCartStore.getState().items).toHaveLength(0);
  });

  it("clears the cart", () => {
    useCartStore.getState().addItem(baseItem);
    useCartStore.getState().addItem({ ...baseItem, productId: 2 });
    useCartStore.getState().clearCart();
    expect(useCartStore.getState().items).toHaveLength(0);
  });

  it("selectCartTotal sums price * quantity across items", () => {
    useCartStore.getState().addItem(baseItem, 2);
    useCartStore.getState().addItem({ ...baseItem, productId: 2, price: 5 }, 1);
    expect(selectCartTotal(useCartStore.getState())).toBe(10 * 2 + 5 * 1);
  });

  it("selectCartCount sums quantities across items", () => {
    useCartStore.getState().addItem(baseItem, 2);
    useCartStore.getState().addItem({ ...baseItem, productId: 2 }, 3);
    expect(selectCartCount(useCartStore.getState())).toBe(5);
  });
});
