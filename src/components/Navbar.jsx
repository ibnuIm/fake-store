import { useCart } from "../hooks/useCart";
import { useSidebar } from "../hooks/useSidebar";

import { IoBagOutline } from "react-icons/io5";

const Navbar = () => {
  const { toggle } = useSidebar();
  const { totalItems } = useCart();

  return (
    <div className="navbar bg-base-100 shadow-sm px-7">
      <div className="navbar-start">
        <a className="btn btn-ghost text-xl">daisyUI</a>
      </div>

      <div className="navbar-end">
        <button className="cursor-pointer flex relative max-w-[50px]" onClick={toggle}>
          <IoBagOutline className="text-2xl" />
        </button>
        {/* <div className="bg-red-500 absolute -right-2 -bottom-2 text-[12px] w-[18px] text-white rounded-full flex justify-center items-center">
          {totalItems}
        </div> */}
      </div>
    </div>
  );
};

export default Navbar;
