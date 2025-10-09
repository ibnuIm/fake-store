import { atom } from "jotai";

export const cartAtom = atom([]);

export const addToCartAtom = atom(null, (get, set, product) => {
  const prevCart = get(cartAtom);
  const existingItem = prevCart.find((item) => item.id === product.id);

  if (existingItem) {
    const newCart = prevCart.map((item) =>
      item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
    );
    set(cartAtom, newCart);
  } else {
    const newItem = { ...product, quantity: 1 };
    set(cartAtom, [...prevCart, newItem]);
  }
});

export const removeFromCartAtom = atom(null, (get, set, id) => {
  const newCart = get(cartAtom).filter((item) => item.id !== id);
  set(cartAtom, newCart);
});

export const updateQuantityAtom = atom(null, (get, set, { id, type }) => {
  const cart = get(cartAtom);

  const newCart = cart.map((item) => {
    if (item.id !== id) return item;

    let newQTY = item.quantity;

    if (type === "increase") {
      newQTY += 1;
    } else if (type === "decrease") {
      newQTY = Math.max(1, newQTY - 1);
    }

    return { ...item, quantity: newQTY };
  });

  set(cartAtom, newCart);
});

export const clearCartAtom = atom(null, (_get, set) => {
  set(cartAtom, []);
});
