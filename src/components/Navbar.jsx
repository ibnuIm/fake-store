import { useEffect, useState } from "react";
import { useCart } from "../hooks/useCart";
import { useSidebar } from "../hooks/useSidebar";

import { IoBagOutline } from "react-icons/io5";
import Logo from "../assets/shopper.png";

const Navbar = () => {
  const [isActive, setIsActive] = useState(false);
  const { toggle } = useSidebar();
  const { cart } = useCart();

  useEffect(() => {
    window.addEventListener("scroll", () => {
      window.scrollY > 20 ? setIsActive(true) : setIsActive(false);
    });
  }, []);

  return (
    <div
      className={`${
        isActive ? "backdrop-blur-sm bg-gray-200/30" : "bg-none"
      } navbar fixed px-10 z-10 transition-all`}
    >
      <div className="navbar-start">
        {isActive ? (
          <img className="w-10" src={Logo} alt="logo" />
        ) : (
          <a className="text-xl font-semibold">Fake Store</a>
        )}
      </div>

      <div className="navbar-end">
        <button className="cursor-pointer flex relative max-w-[50px]" onClick={toggle}>
          <IoBagOutline className="text-2xl" />
          {cart.length !== 0 ? (
            <div className="bg-red-500 absolute -right-2 -bottom-2 text-[12px] w-[18px] text-white rounded-full flex justify-center items-center">
              {cart.length}
            </div>
          ) : null}
        </button>
      </div>
    </div>
  );
};

export default Navbar;
