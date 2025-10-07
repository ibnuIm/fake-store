// hooks/useCart.ts
import { useAtom, useSetAtom, useAtomValue } from "jotai";
import {
  cartAtom,
  addToCartAtom,
  removeFromCartAtom,
  updateQuantityAtom,
  clearCartAtom,
} from "../jotai/cartAtoms.js";

export function useCart() {
  const cart = useAtomValue(cartAtom);
  const add = useSetAtom(addToCartAtom);
  const remove = useSetAtom(removeFromCartAtom);
  const updateQty = useSetAtom(updateQuantityAtom);
  const clear = useSetAtom(clearCartAtom);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.quantity * item.price, 0);

  return {
    cart,
    addItem: add,
    removeItem: remove,
    updateQuantity: updateQty,
    clearCart: clear,
    totalItems,
    totalPrice,
  };
}
