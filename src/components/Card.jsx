import { IoAdd, IoEye } from "react-icons/io5";
import { Link } from "react-router-dom";

const Card = ({
  srcImage,
  altImage,
  onAddToCart,
  title,
  category,
  price,
  id,
}) => {
  return (
    <div className="bg-putih p-4 rounded-xl shadow-md">
      <div className="border border-gray-200 h-[300px] mb-4 relative overflow-hidden group transition shadow-sm rounded-[4px] p-5">
        <div className="w-full h-full flex justify-center items-center">
          <figure className="w-[200px] h-full mx-auto flex justify-center items-center">
            <img
              className="max-h-[130px] group-hover:scale-110 transition duration-300"
              src={srcImage}
              alt={altImage}
            />
          </figure>
        </div>
        <div className="absolute top-6 -right-11 group-hover:right-5 p-2 flex flex-col justify-center items-center opacity-0 gap-y-2 group-hover:opacity-100 transition-all duration-300">
          <button onClick={onAddToCart}>
            <div className="flex justify-center items-center text-white w-12 h-12 bg-red-500">
              <IoAdd className="text-3xl" />
            </div>
          </button>
          <Link
            to={`/product/${id}`}
            className="w-12 h-12 bg-white flex justify-center items-center text-gray-700 drop-shadow-xl"
          >
            <IoEye />
          </Link>
        </div>
      </div>
      <div>
        <div className="text-sm capitalize text-gray-500 mb-1">{category}</div>
        <Link to={`/product/${id}`}>
          <h2 className="font-semibold mb-1">{title?.slice(0, 30)}...</h2>
        </Link>
        <div className="font-semibold">{price}</div>
      </div>
    </div>
  );
};

export default Card;
