import Link from "next/link";
import React from "react";
import { FiSearch } from "react-icons/fi";

const SearchBar = () => {
  return (
    <>
      <div className="lg:flex-1 hidden lg:flex">
        <input
          type="text"
          placeholder="ابحث ..."
          className="border-none outline-none w-full max-w-xl mx-auto bg-white text-black text-2xl px-4 py-2 rounded-lg"
        />
      </div>

      <Link href={"/search"} className="header_icon lg:hidden">
        <FiSearch />
      </Link>
    </>
  );
};

export default SearchBar;
