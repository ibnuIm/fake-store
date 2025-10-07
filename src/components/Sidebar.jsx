import { Link } from "react-router-dom";
import { IoArrowForward, IoTrashOutline } from "react-icons/io5";

import { useSidebar } from "../hooks/useSidebar.js";

const Sidebar = () => {
  const { isOpen, close } = useSidebar();

  return (
    <div
      className={`${
        isOpen ? "right-0" : "-right-full"
      } w-full bg-white fixed top-0 h-full shadow-2xl md:w-[35vw] xl:w-[30vw] transition-all duration-300 z-20 px-4 lg:px-[35px]`}
    >
      <div className="flex justify-between items-center py-6 border-b">
        <div className="uppercase text-sm font-semibold">Shopping Bag(0)</div>
        <button onClick={close} className="cursor-pointer w-8 h-8 flex justify-center items-center">
          <IoArrowForward className="text-2xl" />
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
