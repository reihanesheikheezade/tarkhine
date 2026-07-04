import MenuContent from "../features/Menu-page/MenuContent";
import SearchInput from "../ui/SearchInput";
import AppSlider from "../features/Home-page/AppSlider";
import Chips from "../ui/Chips";
import { NavLink } from "react-router-dom";

const chipsMenue = [
  { title: "غذاهای ایرانی" },
  { title: "غذاهای غیر ایرانی" },
  { title: "پیتزاها" },
  { title: "ساندویچ ها" },
];

function MenuPage() {
  const handle = (e, id) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="  max-w-screen-2xl mx-auto   flex flex-col items-center">
      <div className=" w-full h-44">
        <AppSlider />
      </div>

      <div className="w-full px-5 py-2.5 md:py-4  flex justify-center bg-neutralColor-300 mb-2 md:mb-4 xl:mt-40">
        <ul className="flex gap-x-4  md:gap-x-8 w-full max-w-[76.5rem] text-xs md:text-xl text-neutralColor-700">
          <li
            className="text-sm md:text-xl font-bold active:text-red-200"
            onClick={(e) => handle(e, "food")}
          >
            غذای اصلی
          </li>
          <li
            className="text-sm md:text-xl font-bold  "
            onClick={(e) => handle(e, "food")}
          >
            پیش غذا
          </li>
          <li
            className="text-sm md:text-xl font-bold  "
            onClick={(e) => handle(e, "food")}
          >
            دسر
          </li>
          <li
            className="text-sm md:text-xl font-bold  "
            onClick={(e) => handle(e, "food")}
          >
            نوشیدنی
          </li>
        </ul>
      </div>
      <div className="w-full  px-5  flex justify-center  ">
        <div className="w-full max-w-[76.5rem]  flex flex-col gap-y-3 md:flex-row md:justify-between">
          <ul className="flex items-center gap-x-2 font-normal text-xs xl:text-base overflow-x-auto  no-scrollbar">
            {chipsMenue.map((item) => (
              <Chips key={item.title} title={item.title} />
            ))}
          </ul>
          <SearchInput />
        </div>
      </div>
      <div className="w-full px-5 flex justify-center ">
        <MenuContent />
      </div>
    </div>
  );
}

export default MenuPage;
