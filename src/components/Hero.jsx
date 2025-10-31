import { IoArrowForward } from "react-icons/io5";

import MainLayout from "./MainLayout";
import Navbar from "./Navbar";

const Hero = () => {
  return (
    <section className="max-w-full min-h-screen bg-gradient-to-l from-hijau-1 via-hijau-2 to-hijau-3 mb-[24px]">
      <MainLayout>
        <Navbar />

        <div className="grid grid-cols-2 items-center h-[500px]">
          <div className="flex flex-col justify-center">
            <h1 className="font-semibold text-3xl text-justify text-putih mb-4">
              <span className="leading-[150%]">Belanja Pintar,</span>
              <span className="font-bold text-putih text-6xl block">
                Hidup Lebih Praktis
              </span>
            </h1>
            <small className="text-lg font-normal text-putih">
              Koleksi terbaru dengan harga terbaik menunggu kamu.
            </small>
            <div className="relative w-[200px] mt-8 group">
              <button className="border border-kuning text-start w-full px-4 py-2 text-putih rounded-4xl cursor-pointer transition-colors duration-200 group-hover:bg-kuning group-hover:text-hitam">
                Belanja
              </button>

              <div className="absolute top-0 right-0 h-full w-10 bg-kuning rounded-full flex items-center justify-center transition-colors duration-200 group-hover:bg-putih group-hover:text-hitam cursor-pointer">
                <IoArrowForward className="text-white text-lg transition-all duration-300 group-hover:text-hitam" />
              </div>
            </div>
          </div>

          <div className="relative w-full flex justify-end">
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
};

export default Hero;
