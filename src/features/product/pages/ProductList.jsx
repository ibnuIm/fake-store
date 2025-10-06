import { useAtom } from "jotai";
import { productAtoms } from "../../../jotai/productAtom";
import { useEffect, useState } from "react";
import { fetchDataProducts } from "../productAPI";

import Loading from "../../../components/Loading";
import EachUtils from "../../../utils/EachUtils";

const ProductList = () => {
  const [products, setProducts] = useAtom(productAtoms);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getProducts = async () => {
      setLoading(true);
      try {
        const data = await fetchDataProducts();
        console.log("Fetched data:", data);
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
    <section className="py-16 px-7">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-[30px] max-w-sm max-auto md:max-w-none md:mx-0">
        <EachUtils
          of={products}
          render={(product) => (
            <div className="card bg-[#6c757d] h-[300px] mb-4 relative overflow-hidden group transition shadow-sm">
              <div className="w-full h-full flex justify-center items-center">
                <figure className="w-[200px] h-full mx-auto flex justify-center items-center">
                  <img
                    className="max-h-[130px] group-hover:scale-110 transition duration-300"
                    src={product.image}
                    alt="Shoes"
                  />
                </figure>
              </div>
              <div className=""></div>
            </div>
          )}
        />
      </div>
    </section>
  );
};

export default ProductList;
