import { Link } from "react-router-dom";
import { IoClose } from "react-icons/io5";
import { IoMdAdd, IoMdRemove } from "react-icons/io";
import { useCart } from "../../../hooks/useCart";
import { formatDollar } from "../../../utils/actions";

const CartItem = ({ item }) => {
  const { removeItem, updateQuantity } = useCart();
  const { id, title, image, price, quantity } = item;

  return (
    <div className="flex gap-x-4 py-2 lg:px-6 border-b border-gray-200 w-full font-light text-gray-500">
      <div className="w-full min-h-36 flex items-center gap-x-4">
        <Link to={`/product/${id}`}>
          <img className="max-w-20" src={image} alt={title} />
        </Link>
        <div className="w-full flex flex-col">
          <div className="flex justify-between mb-2">
            <Link
              to={`/product/${id}`}
              className="text-sm uppercase font-medium max-w-60 text-gray-800 hover:underline"
            >
              {title}
            </Link>
            <button
              onClick={() => removeItem(id)}
              className="text-xl cursor-pointer"
            >
              <IoClose className="text-gray-500 hover:text-red-500 transition" />
            </button>
          </div>
          <div className="flex gap-x-2 h-9">
            <div className="flex flex-1 max-w-24 items-center h-full border text-gray-800 font-medium">
              {/* icon minus */}
              <button
                onClick={() => updateQuantity({ id, type: "decrease" })}
                className="flex-1 h-full flex items-center justify-center cursor-pointer"
              >
                <IoMdRemove />
              </button>
              {/* quantity */}
              <div className="h-full flex justify-center items-center px-2">
                {quantity}
              </div>
              {/* icon plus */}
              <button
                onClick={() => updateQuantity({ id, type: "increase" })}
                className="flex-1 h-full flex items-center justify-center cursor-pointer"
              >
                <IoMdAdd />
              </button>
            </div>
            <div className="flex-1 flex items-center justify-around">
              {formatDollar(price)}
            </div>
            <div className="flex-1 flex justify-end items-center text-gray-800 font-medium">
              {formatDollar(price * quantity)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
