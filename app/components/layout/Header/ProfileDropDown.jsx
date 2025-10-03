import { TiArrowSortedDown } from "react-icons/ti";
import Avatar from "../../common/Avatar";
import Link from "next/link";
import { FaCrown } from "react-icons/fa";
import { GiSettingsKnobs } from "react-icons/gi";
import { HiOutlineLogout } from "react-icons/hi";

const ProfileDropDown = () => {
  return (
    <div className="dropdown dropdown-end">
      <div className="flex items-center gap-1 cursor-pointer" tabIndex={0}>
        <div className="flex items-center gap-1">
          <Avatar
            name={"walid mostafa"}
            img={
              "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
            }
            size="md"
          />

          <TiArrowSortedDown className="text-2xl" />
        </div>
      </div>

      <ul
        tabIndex={0}
        className="menu dropdown-content text-black bg-base-100 rounded-box z-1 mt-3 w-76 p-2 shadow"
      >
        <Link href={"/profile"} className="dropdown_li">
          <Avatar
            name={"walid mostafa"}
            img={
              "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
            }
            size="md"
          />
          <p className="font-semibold flex-1 line-clamp-2 break-all">
            Walid Mostafa
          </p>
        </Link>

        <Link href={"/"} className="dropdown_li">
          <FaCrown />
          <p>ترقية الحساب</p>
        </Link>

        <Link href={"/"} className="dropdown_li">
          <GiSettingsKnobs />
          <p>الاعدادات</p>
        </Link>

        <Link href={"/"} className="dropdown_li danger">
          <HiOutlineLogout />
          <p>تسجيل الخروج</p>
        </Link>
      </ul>
    </div>
  );
};

export default ProfileDropDown;
