import { LuBellRing } from "react-icons/lu";
import { GrChat, GrHomeRounded } from "react-icons/gr";
import { CgMenu } from "react-icons/cg";
import Image from "next/image";
import Link from "next/link";
import logo from "../../../assets/images/ananas-logo.png";
import ProfileDropDown from "./ProfileDropDown";
import SearchBar from "./SearchBar";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 shadow-md mb-4 bg-mainColor text-white">
      <div className="container py-4 flex items-center justify-between gap-4">
        <Link href="/" className="hidden lg:block">
          <Image
            src={logo}
            alt="Logo"
            width={150}
            height={50}
            className="object-contain"
          />
        </Link>

        <span className="header_icon lg:hidden">
          <CgMenu />
        </span>

        <span className="header_icon">
          <GrHomeRounded />
        </span>

        <SearchBar />

        <span className="header_icon">
          <GrChat />
        </span>

        <span className="header_icon">
          <LuBellRing />
        </span>

        <ProfileDropDown />
      </div>
    </header>
  );
};

export default Header;
