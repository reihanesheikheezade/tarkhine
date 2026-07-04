import FoodList from "../foods/FoodList";
import { useFoods } from "../foods/useFoods";

const FoodsType = [
  { categoryFood: "iraniFoods", title: "غذاهای ایرانی" },
  { categoryFood: "foreign", title: "غذاهای غیر ایرانی" },
  { categoryFood: "pitza", title: "پیتزاها" },
  { categoryFood: "sandwitch", title: "ساندویچ ها" },
];

function MenuContent() {
  
  return (
    <div className=" w-full max-w-[1224px]  mt-4 xl:pt-11">
      <div className="flex items-center justify-between mb-3 xl:mb-5">
        <h4 className="text-base xl:text-2xl font-bold text-neutralColor-800">
          غذاهای ایرانی
        </h4>
        <button className="flex items-center border border-primary px-2 py-1 xl:px-8 xl:py-2 text-xs xl:text-base font-normal xl:font-medium text-primary rounded gap-2 ">
          <span>
            <img
              src="/Images/shopping-cart.svg"
              alt=""
              className="w-5 h-5 xl:w-6 xl:h-6"
            />
          </span>
          تکمیل خرید
        </button>
      </div>
      <div className="">
        {FoodsType.map((foodType) => (
          <FoodList key={foodType.title} foodType={foodType} />
        ))}
      </div>
    </div>
  );
}

export default MenuContent;
