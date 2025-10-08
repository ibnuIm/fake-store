import { useAtom } from "jotai";
import { productAtoms } from "../../../jotai/productAtoms.js";
import { useEffect, useState } from "react";
import { fetchDataProducts } from "../productAPI.js";
import { useCart } from "../../../hooks/useCart.js";

import Loading from "../../../components/Loading.jsx";
import EachUtils from "../../../utils/EachUtils.jsx";
import { IoAdd, IoEye } from "react-icons/io5";
import { Link } from "react-router-dom";

const ProductList = () => {
  const [products, setProducts] = useAtom(productAtoms);
  const [loading, setLoading] = useState(true);
  const { addItem } = useCart();

  useEffect(() => {
    const getProducts = async () => {
      setLoading(true);
      try {
        const data = await fetchDataProducts();
        setProducts(data);
      } catch (error) {
        console.error("Failed to fetch products: ", error?.message || error);
      } finally {
        setLoading(false);
      }
    };

    getProducts();
  }, []);

  if (loading) return <Loading />;

  return (
    <section className="py-16 px-7 container mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-[30px] max-w-sm max-auto md:max-w-none md:mx-0">
        <EachUtils
          of={products}
          render={(product, index) => (
            <div key={product?.id ?? index}>
              <div className="border border-gray-200 h-[300px] mb-4 relative overflow-hidden group transition shadow-sm">
                <div className="w-full h-full flex justify-center items-center">
                  <figure className="w-[200px] h-full mx-auto flex justify-center items-center">
                    <img
                      className="max-h-[130px] group-hover:scale-110 transition duration-300"
                      src={product.image}
                      alt="Shoes"
                    />
                  </figure>
                </div>
                <div className="absolute top-6 -right-11 group-hover:right-5 p-2 flex flex-col justify-center items-center opacity-0 gap-y-2 group-hover:opacity-100 transition-all duration-300">
                  <button onClick={() => addItem(product)}>
                    <div className="flex justify-center items-center text-white w-12 h-12 bg-red-500">
                      <IoAdd className="text-3xl" />
                    </div>
                  </button>
                  <Link
                    to={`/product/${product.id}`}
                    className="w-12 h-12 bg-white flex justify-center items-center text-gray-700 drop-shadow-xl"
                  >
                    <IoEye />
                  </Link>
                </div>
              </div>
              <div>
                <div className="text-sm capitalize text-gray-500 mb-1">{product.category}</div>
                <Link to={`/product/${product.id}`}>
                  <h2 className="font-semibold mb-1">{product.title}</h2>
                </Link>
                <div className="font-semibold">$ {product.price}</div>
              </div>
            </div>
          )}
        />
      </div>
    </section>
  );
};

export default ProductList;
