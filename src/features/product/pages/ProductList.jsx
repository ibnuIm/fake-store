import { useAtom } from "jotai";
import { productAtoms } from "../../../jotai/productAtoms.js";
import { forwardRef, useEffect, useState } from "react";
import { fetchDataProducts } from "../productAPI.js";
import { useCart } from "../../../hooks/useCart.js";

import Loading from "../../../components/Loading.jsx";
import EachUtils from "../../../utils/EachUtils.jsx";
import { formatDollar } from "../../../utils/actions.js";
import Card from "../../../components/Card.jsx";

const ProductList = forwardRef((props, ref) => {
  const [products, setProducts] = useAtom(productAtoms);
  const [visibleCount, setVisibleCount] = useState(10);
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

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 5);
  };

  if (loading) return <Loading />;

  return (
    <div ref={ref}>
      <h1 className="font-semibold text-2xl text-hitam">Product</h1>
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-[30px] max-w-sm mx-auto md:max-w-none md:mx-0">
        <EachUtils
          of={products.slice(0, visibleCount)}
          render={(product, index) => (
            <Card
              key={product?.id ?? index}
              srcImage={product.image}
              altImage={"product.img"}
              onAddToCart={() => addItem(product)}
              title={product.title}
              category={product.category}
              price={formatDollar(product.price)}
              id={product.id}
            />
          )}
        />

        {visibleCount < products.length && (
          <div className="col-span-full flex justify-center">
            <button
              onClick={handleLoadMore}
              className="btn w-[300px] bg-kuning text-putih hover:bg-amber-300 transition-colors duration-300"
            >
              Load More
            </button>
          </div>
        )}
      </section>
    </div>
  );
});

export default ProductList;
