import { useAtom } from "jotai";
import { useSidebar } from "../hooks/useSidebar";

import { IoBagOutline } from "react-icons/io5";

const Navbar = () => {
  const { toggle } = useSidebar();

  return (
    <div className="navbar bg-base-100 shadow-sm px-7">
      <div className="navbar-start">
        <a className="btn btn-ghost text-xl">daisyUI</a>
      </div>

      <div className="navbar-end">
        <button className="cursor-pointer flex relative" onClick={toggle}>
          <IoBagOutline className="text-2xl" />
        </button>
      </div>
    </div>
  );
};

export default Navbar;
