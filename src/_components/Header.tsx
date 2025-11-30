import { useState } from "react";
import { UseMealContext } from "../hooks";
import { FaCartArrowDown } from "react-icons/fa";
import Cart from "./Cart";

function Header() {
  const { filterBySearch,cart } = UseMealContext();
  const [inpVAlue, setInpValue] = useState<string>("");
  const [isopen, setIsOpen] = useState<boolean>(false);

  function handleClick() {
    filterBySearch(inpVAlue);
  }
  return (
    <div>
  <header
    className="flex flex-col md:flex-row bg-slate-800 px-2 md:px-6 lg:px-20 justify-between py-3 items-center text-gray-100"
    dir="rtl"
  >
    <div className="flex items-center gap-2 w-full md:w-auto justify-between">
      <p className="text-2xl flex items-center gap-2 border-l-2 pl-3">
        <FaCartArrowDown
          className="cursor-pointer"
          onClick={() => setIsOpen(!isopen)}
        />
        <span className="text-lg">{cart.length}</span>
      </p>

  
      <div
        className={`bg-white fixed top-0 z-20 transition-transform duration-300
          ${isopen ? "translate-x-0" : "translate-x-full"}
          w-full sm:w-[400px] h-screen right-0`}
      >
        <Cart setOpen={setIsOpen} isOpen={isopen} />
      </div>

      <p className="cursor-pointer hover:text-gray-400 transition text-lg md:text-2xl">
        مطعم جديد
      </p>
    </div>

    <div className="flex items-center gap-2 mt-2 md:mt-0 w-full md:w-auto">
      <input
        type="text"
        placeholder="ابحث"
        className="flex-1 md:flex-none border bg-white text-slate-900 p-2 rounded outline-none"
        value={inpVAlue}
        onChange={(e) => setInpValue(e.target.value)}
      />
      <button
        className="p-2 rounded border cursor-pointer hover:bg-gray-500 transition"
        onClick={handleClick}
      >
        ابحث
      </button>
    </div>
  </header>
</div>

  );
}

export default Header;
