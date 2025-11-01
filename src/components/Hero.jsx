import { IoArrowForward } from "react-icons/io5";

import MainLayout from "./MainLayout";
import Navbar from "./Navbar";
import { forwardRef } from "react";

const Hero = forwardRef(({ handleNavbarClick }, ref) => {
  return (
    <section
      className="max-w-full min-h-screen bg-gradient-to-l from-hijau-1 via-hijau-2 to-hijau-3 mb-[40px]"
      ref={ref}
    >
      <MainLayout>
        <Navbar onNavbarClick={handleNavbarClick} />

        <div className="grid grid-cols-1 lg:grid-cols-2 items-center h-[850px] md:h-[950px] lg:h-[500px]">
          <div className="flex flex-col justify-center">
            <h1 className="font-semibold text-xl md:text-3xl text-putih mb-4 text-center md:text-left">
              <span className="leading-[150%]">Belanja Pintar,</span>
              <span className="font-bold text-putih text-3xl block md:text-6xl">
                Hidup Lebih Praktis
              </span>
            </h1>
            <small className="text-sm md:text-lg font-normal text-putih text-center md:text-left">
              Koleksi terbaru dengan harga terbaik menunggu kamu.
            </small>
            <div className="relative w-full md:w-[200px] mt-8 px-5 md:px-0 group">
              <button className="border border-kuning text-start w-full px-4 py-2 text-putih rounded-4xl cursor-pointer transition-colors duration-200 group-hover:bg-kuning group-hover:text-hitam">
                Order Now
              </button>

              <div className="absolute top-0 right-5 md:right-0 h-full w-10 bg-kuning rounded-full flex items-center justify-center transition-colors duration-200 group-hover:bg-putih group-hover:text-hitam cursor-pointer">
                <IoArrowForward className="text-white text-lg transition-all duration-300 group-hover:text-hitam" />
              </div>
            </div>
          </div>

          <div className="relative w-full flex justify-end -mt-[80px] lg:-mt-0">
            <div className="w-[400px] h-[450px] bg-hijau-1 rounded-md"></div>
            <img
              src="/images/t-shirt.png"
              alt="t-shirt.png"
              className="absolute top-0 right-0 w-[900px]"
            />
          </div>
        </div>
      </MainLayout>
    </section>
  );
});

export default Hero;
