import MenuContent from "../features/Menu-page/MenuContent";
import SearchInput from "../ui/SearchInput";
import AppSlider from "../features/Home-page/AppSlider";
import { NavLink } from "react-router-dom";
import { useState } from "react";
import scrollToElement from "../utils/scrollToElement";

const foodsType = {
  food: [
    { categoryFood: "iraniFoods", title: "غذاهای ایرانی" },
    { categoryFood: "international", title: "غذاهای غیر ایرانی" },
    { categoryFood: "pizza", title: "پیتزاها" },
    { categoryFood: "sandwich", title: "ساندویچ ها" },
  ],
  starter: [{ categoryFood: "starter", title: "پیش غذا" }],
  dessert: [{ categoryFood: "dessert", title: "دسر" }],
  drinks: [{ categoryFood: "drinks", title: "نوشیدنی" }],
};

function MenuPage() {
  const [open, setOpen] = useState(false);
  const handle = (e, id) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="  max-w-screen-2xl mx-auto   flex flex-col items-center">
      <div className=" w-full ">
        <AppSlider />
      </div>
      <div className="sticky top-0  z-10 w-full flex items-center justify-center bg-neutralColor-100">
        <div className="   w-full px-5 xl:px-0  max-w-[76.5rem]  py-2.5 md:py-4  flex justify-between items-center  ">
          <ul className="flex gap-x-4  md:gap-x-8 w-full max-w-[76.5rem] text-xs md:text-sm xl:text-base font-bold  text-neutralColor-700">
            <li
              className=" relative   "
              onMouseEnter={() => setOpen(true)}
              onMouseLeave={() => setOpen(false)}
              // onClick={(e) => handle(e, "food")}
            >
              غذای اصلی
              <div
                className={`w-48  md:w-52 absolute top-45 right-0 mt-2 transition-all duration-300 overflow-hidden  p-3 px-1.5   bg-neutralColor-100 border-t border-solid border-t-black
                  ${open ? "opacity-100 visible" : "opacity-0 invisible"}`}
              >
                <ul className="w-full flex flex-col items-start  font-normal text-xs xl:text-sm overflow-x-auto  no-scrollbar">
                  {Object.entries(foodsType)[0][1].map((type) => (
                    <ChildItems key={type.categoryFood} foodType={type} />
                  ))}
                </ul>
              </div>
            </li>
            <li onClick={() => scrollToElement("starter")}>پیش غذا</li>
            <li onClick={() => scrollToElement("dessert")}>دسر</li>
            <li onClick={() => scrollToElement("drinks")}>نوشیدنی</li>
          </ul>
        </div>
      </div>

      <div className="w-full px-5 flex justify-center  ">
        <MenuContent foodsType={foodsType} />
      </div>
    </div>
  );
}

export default MenuPage;

function ChildItems({ foodType }) {
  return (
    <li
      onClick={() => scrollToElement(foodType.categoryFood)}
      className=" w-full px-2.5 rounded-lg  py-2 hover:bg-white  text-nowrap "
    >
      <span className="block">{foodType.title}</span>
    </li>
  );
}
