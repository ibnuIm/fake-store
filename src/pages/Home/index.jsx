import { useRef } from "react";

import Hero from "../../components/Hero";
import MainLayout from "../../components/MainLayout";
import Sidebar from "../../components/Sidebar";
import ProductList from "../../features/product/pages/ProductList";
import Footer from "../../components/Footer";
import ScrollToTop from "../../components/ScrollToTop";

const index = () => {
  const sectionRefs = {
    1: useRef(null), // Home
    2: useRef(null), // Product
  };

  const handleNavbarClick = (id) => {
    const ref = sectionRefs[id];
    console.log("Klik ID:", id, "Ref:", ref?.current);
    if (ref?.current) {
      ref.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <ScrollToTop />
      <Hero handleNavbarClick={handleNavbarClick} ref={sectionRefs[1]} />
      <MainLayout>
        <Sidebar />
        <ProductList ref={sectionRefs[2]} />
      </MainLayout>
      <Footer handleNavbarClick={handleNavbarClick} />
    </>
  );
};

export default index;
