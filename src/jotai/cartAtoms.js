import { atom } from "jotai";

export const cartAtom = atom([]);

export const addToCartAtom = atom(null, (get, set, newItem) => {
  const prevCart = get(cartAtom);
  const existingItem = prevCart.find((item) => item.id === newItem.id);

  if (existingItem) {
    const updatedCart = prevCart.map((item) =>
      item.id === newItem.id ? { ...item, quantity: item.quantity + newItem.quantity } : item
    );
    set(cartAtom, updatedCart);
  } else {
    set(cartAtom, [...prevCart, newItem]);
  }
});

export const removeFromCartAtom = atom(null, (get, set, id) => {
  const newCart = get(cartAtom).filter((item) => item.id !== id);
  set(cartAtom, newCart);
});

export const updateQuantityAtom = atom(null, (get, set, { id, quantity }) => {
  const newCart = get(cartAtom).map((item) => (item.id === id ? { ...item, quantity } : item));
  set(cartAtom, newCart);
});

export const clearCartAtom = atom(null, (_get, set) => {
  set(cartAtom, []);
});
