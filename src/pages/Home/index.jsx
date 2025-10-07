import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import ProductList from "../../features/product/pages/ProductList";

const index = () => {
  return (
    <section>
      <Navbar />
      <Sidebar />
      <ProductList />
    </section>
  );
};

export default index;
