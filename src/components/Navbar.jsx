import { useEffect, useState } from "react";
import { useCart } from "../hooks/useCart";
import { useSidebar } from "../hooks/useSidebar";

import { IoBagOutline } from "react-icons/io5";
import Logo from "../assets/shopper.png";
import EachUtils from "../utils/EachUtils";

const Navbar = () => {
  const [isActive, setIsActive] = useState(false);
  const { toggle } = useSidebar();
  const { cart } = useCart();

  useEffect(() => {
    window.addEventListener("scroll", () => {
      window.scrollY > 20 ? setIsActive(true) : setIsActive(false);
    });
  }, []);

  const navOptions = [
    {
      name: "Home",
      link: "/",
    },
    {
      name: "About",
      link: "/about",
    },
    {
      name: "Contact",
      link: "/contact",
    },
  ];

  return (
    <>
      <section className="fixed top-0 left-0 w-full bg-transparent z-20 mt-4">
        <div className="w-700px md:w-[800px] lg:w-[1080px] mx-auto px-5 py-1 flex justify-between items-center rounded-4xl bg-putih text-hitam">
          <div className="navbar-start flex items-center gap-2">
            <a className="text-xl font-semibold">FakeStore</a>
          </div>

          <div className="navbar-center hidden lg:flex">
            <ul className="menu menu-horizontal px-1">
              <EachUtils
                of={navOptions}
                render={(item) => (
                  <li key={item.name}>
                    <a href={item.link}>{item.name}</a>
                  </li>
                )}
              />
            </ul>
          </div>

          <div className="navbar-end">
            <button
              className="cursor-pointer flex relative max-w-[50px] w-[50px] h-[50px] justify-center items-center aspect-square rounded-full hover:bg-gray-200 transition-colors duration-200"
              onClick={toggle}
            >
              <IoBagOutline className="text-2xl" />
              {cart.length !== 0 && (
                <div className="bg-red-500 absolute -right-2 -bottom-2 text-[12px] w-[18px] text-white rounded-full flex justify-center items-center">
                  {cart.length}
                </div>
              )}
            </button>

            {/* Tombol menu (muncul hanya di mobile) */}
            <div className="dropdown dropdwon-end lg:hidden">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost btn-circle"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </div>

              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-gray-100 rounded-box w-52"
              >
                <EachUtils
                  of={navOptions}
                  render={(item) => (
                    <li key={item.name}>
                      <a href={item.link}>{item.name}</a>
                    </li>
                  )}
                />
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Spacer supaya konten tidak ketimpa navbar */}
      <div className="h-[80px]" />
    </>
  );
};

export default Navbar;
