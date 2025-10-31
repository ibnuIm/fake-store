import Hero from "../../components/Hero";
import MainLayout from "../../components/MainLayout";
import Sidebar from "../../components/Sidebar";
import ProductList from "../../features/product/pages/ProductList";

const index = () => {
  return (
    <>
      <Hero />
      <MainLayout>
        <Sidebar />
        <ProductList />
      </MainLayout>
    </>
  );
};

export default index;
