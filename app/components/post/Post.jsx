import { FiPhone, FiSmile } from "react-icons/fi";
import { IoChatbubbleEllipsesOutline } from "react-icons/io5";
import { MdOutlineKeyboardArrowDown, MdOutlineShare } from "react-icons/md";
import { BiCommentDetail } from "react-icons/bi";
import Avatar from "../common/Avatar";
import { FaComments, FaEye } from "react-icons/fa";
import { PiImageBold } from "react-icons/pi";

const Post = () => {
  return (
    <div className="w-full bg-white shadow-lg rounded-lg overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-3">
          <Avatar
            name={"walid mostafa"}
            img={
              "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
            }
            size="lg"
          />
          <div className="text-right">
            <h3 className="font-bold text-lg text-mainColor">محمد محمود</h3>
            <p className="text-sm text-gray-500">منذ ٣٠ دقائق</p>
          </div>
        </div>

        <span className="text-3xl">
          <MdOutlineKeyboardArrowDown />
        </span>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 text-gray-600 p-4">
        <span className="bg-gray-100 px-3 py-1 rounded">القاهرة</span>
        <span className="bg-gray-100 px-3 py-1 rounded">
          شركات - معدات مهنية
        </span>
        <span className="bg-gray-100 px-3 py-1 rounded">معدات يدوية</span>
      </div>

      {/* Content */}
      <div className="px-4 space-y-4">
        <h2 className="text-xl font-bold text-gray-800 line-clamp-1">
          ماكينه كبس السيلاج فى بالات دورانيينه
        </h2>
        <p className="text-lg text-gray-700 line-clamp-3">
          كبس السيلاج فى بالات دورانيينه
        </p>
        <button className="text-mainColor font-semibold cursor-pointer">
          اقرأ أكثر
        </button>
      </div>

      {/* Image */}
      <div>
        <div className="w-full h-64 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80"
            alt="ماكينة كبس السيلاج"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Stats */}
      <div className="px-4 py-3 flex items-center justify-between gap-2 text-gray-600">
        <div className="flex items-center gap-1">
          <FaComments className="text-mainColor text-xl" />
          <span>12</span>
          <p>التعليقات</p>
        </div>

        <div className="flex items-center gap-1">
          <FaEye className="text-mainColor text-xl" />
          <span>12609</span>
          <p>مشاهدة</p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="px-4 py-2 flex items-center justify-between border-y border-gray-300">
        <button className="flex-1 flex justify-center p-2 rounded-xl cursor-pointer text-gray-500 hover:bg-gray-100 transition">
          <FiSmile className="text-3xl" />
        </button>
        <button className="flex-1 flex justify-center p-2 rounded-xl cursor-pointer text-gray-500 hover:bg-gray-100 transition">
          <IoChatbubbleEllipsesOutline className="text-3xl" />
        </button>
        <button className="flex-1 flex justify-center p-2 rounded-xl cursor-pointer text-gray-500 hover:bg-gray-100 transition">
          <MdOutlineShare className="text-3xl" />
        </button>
        <button className="flex-1 flex justify-center p-2 rounded-xl cursor-pointer text-gray-500 hover:bg-gray-100 transition">
          <BiCommentDetail className="text-3xl" />
        </button>
        <button className="flex-1 flex justify-center p-2 rounded-xl cursor-pointer text-gray-500 hover:bg-gray-100 transition">
          <FiPhone className="text-3xl" />
        </button>
      </div>

      {/* Comment Input */}
      <div className="p-4 flex items-center gap-2 bg-gray-100">
        <Avatar
          name={"walid mostafa"}
          img={
            "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
          }
          size="md"
        />

        <div className="flex-1">
          <input
            type="text"
            placeholder="تعليق"
            className="w-full py-2 px-4 bg-white rounded-full focus:outline-none focus:ring-2 focus:ring-mainColor transition"
          />
        </div>

        <div className="flex items-center gap-2">
          <button className="text-gray-400 text-3xl hover:text-mainColor transition cursor-pointer">
            <PiImageBold />
          </button>
          <button className="text-gray-400 text-3xl hover:text-mainColor transition cursor-pointer">
            <FiSmile />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Post;
