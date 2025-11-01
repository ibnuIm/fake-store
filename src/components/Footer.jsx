import { IoLogoGithub, IoLogoInstagram } from "react-icons/io5";
import EachUtils from "../utils/EachUtils";
import MainLayout from "./MainLayout";

const Footer = ({ handleNavbarClick }) => {
  const navOptions = [
    { id: 1, name: "Home" },
    { id: 2, name: "Product" },
  ];

  return (
    <section className="mt-10">
      <div className="bg-gray-100 max-w-screen min-h-[300px] pt-5">
        <MainLayout>
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="flex flex-col justify-between min-h-[300px]">
              <h1 className="text-hitam font-semibold text-2xl">
                Fake Store Project
                <span className="block font-normal text-lg text-hijau-2 w-[350px] leading-[150%]">
                  Platform demo e-commerce untuk belajar dan testing API.
                </span>
              </h1>
              <div className="flex items-center gap-10 pb-5">
                <EachUtils
                  of={navOptions}
                  render={(option) => (
                    <button
                      key={option.id}
                      className="text-hitam hover:text-hijau-2 font-semibold text-lg cursor-pointer transition-colors duration-300"
                      onClick={() => handleNavbarClick(option.id)}
                    >
                      {option.name}
                    </button>
                  )}
                />
              </div>
            </div>

            <div className="space-y-6 pb-5 md:pb-0">
              <div className="bg-gray-900 w-[500px] px-10">
                <p className="text-putih font-semibold text-lg ">Media</p>
              </div>
              <div className="flex gap-10 items-center px-10">
                <IoLogoGithub className="w-10 h-10 hover:scale-110 hover:text-hijau-2 transition-all duration-300 cursor-pointer" />
                <IoLogoInstagram className="w-10 h-10 hover:scale-110 hover:text-hijau-2 transition-all duration-300 cursor-pointer" />
              </div>
            </div>
          </div>
        </MainLayout>
        <div className="max-w-screen bg-gray-900 min-h-[50px] flex justify-end items-center pr-3">
          <h1 className="text-putih font-semibold text-lg">
            &copy; 2025 Fake Store. Created By Seoryang
          </h1>
        </div>
      </div>
    </section>
  );
};

export default Footer;
