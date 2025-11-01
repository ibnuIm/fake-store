import { IoArrowForward, IoTrashOutline } from "react-icons/io5";

import { useSidebar } from "../hooks/useSidebar.js";
import { useCart } from "../hooks/useCart.js";
import EachUtils from "../utils/EachUtils.jsx";
import CartItem from "../features/cart/component/CartItem.jsx";
import { formatDollar } from "../utils/actions.js";

const Sidebar = () => {
  const { isOpen, close } = useSidebar();
  const { cart, clearCart, totalPrice } = useCart();

  return (
    <div
      className={`${
        isOpen ? "right-0" : "-right-full"
      } w-full bg-white fixed top-0 h-full shadow-2xl md:w-[35vw] xl:w-[30vw] transition-all duration-300 z-30 px-4 lg:px-[35px] overflow-y-scroll hide-scrollbar`}
    >
      <div className="flex justify-between items-center py-6 border-b">
        <div className="uppercase text-sm font-semibold">
          Shopping Bag({cart.length})
        </div>
        <button
          onClick={close}
          className="cursor-pointer w-8 h-8 flex justify-center items-center"
        >
          <IoArrowForward className="text-2xl" />
        </button>
      </div>
      <div>
        <EachUtils
          of={cart}
          render={(item, index) => (
            <CartItem item={item} key={item?.id ?? index} />
          )}
        />
      </div>
      {cart.length !== 0 ? (
        <div className="bg-pink-200 flex flex-col gap-y-3 py-4 mt-4 px-4">
          <div className="flex w-full justify-between items-center">
            <div className="uppercase font-semibold">
              <span className="mr-2">Total: </span>
              {formatDollar(totalPrice)}
            </div>
            <button
              onClick={() => clearCart()}
              className="cursor-pointer py-4 bg-red-500 text-white w-12 h-12 flex justify-center items-center text-xl"
            >
              <IoTrashOutline />
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default Sidebar;
