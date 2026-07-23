import { IoHeartOutline, IoHeartSharp } from "react-icons/io5";
import { useDebouncedProductLike } from "../../hooks/useDebouncedProductLike";
import {
  toPersianNumbers,
  toPersianNumbersWithComma,
} from "../../utils/toPersianNumbers";
import truncateText from "../../utils/truncateText";
import { useCart } from "../cart/useCart";
import { BsTrash3 } from "react-icons/bs";
import { FaMinus, FaPlus } from "react-icons/fa6";
import app from "../../services/axios";
import AddToCartBtn from "../../ui/AddToCartBtn";

function DescreptionFood({ food }) {
  return (
    <div className=" flex-1 flex flex-col justify-between py-3.5  px-2.5 lg:py-4 text-neutralColor-800 ">
      <FirstRowDesc food={food} />
      <SecondRowDesc food={food} />
      <FoodActions food={food} />
    </div>
  );
}

export default DescreptionFood;

function FirstRowDesc({ food }) {
  return (
    <div className="flex items-center text-[10px] font-bold  ">
      <span className="flex-1 text-xs  lg:text-base font-semibold">
        {food.name}
      </span>
      {food.discount && (
        <>
          <span className="text-neutralColor-500 lg:text-base font-normal line-through">
            {toPersianNumbersWithComma(food.price)}
          </span>
          <span className="w-8 h-5  mr-2 text-error lg:text-xs bg-[#FFF2F2] rounded-xl flex items-center justify-center   xl:font-bold">
            %{toPersianNumbers(food.discount)}
          </span>
        </>
      )}
    </div>
  );
}
function SecondRowDesc({ food }) {
  return (
    <div className="flex items-start justify-between text-[0.625rem] font-bold">
      <div className="text-xs lg:text-sm font-normal xl:w-56 ">
        <span className="xl:hidden">{truncateText(food.desc, 20)}</span>
        <span className="hidden xl:block">{food.desc}</span>
      </div>
      <span className="lg:text-base font-normal">
        {food.discount
          ? toPersianNumbersWithComma(food.price * (1 - food.discount / 100))
          : toPersianNumbersWithComma(food.price)}
        تومان
      </span>
    </div>
  );
}

export function FoodActions({ food }) {
  const { cart, addToCart, updateQuantity, removeCartItem } = useCart();
  const { toggleLike } = useDebouncedProductLike();

  const cartItem = cart?.find((cItem) => cItem.id === food.id);

  return (
    <div className=" flex items-center ">
      <div className="flex items-center flex-1 gap-x-2 ">
        <button
          id="favoritesBtn"
          onClick={(e) => {
            toggleLike(food);
          }}
        >
          {food.isLiked ? (
            <IoHeartSharp className="text-red-600 w-4 h-4 md:w-5 md:h-5" />
          ) : (
            <IoHeartOutline className="w-4 h-4 md:w-5 md:h-5" />
          )}
        </button>

        {/* <StarRating
          rating={food.rating}
          // onRate={(value => rate(food , value))}
          onRate={()=> rate(food,2)}
         /> */}

        {/* <div className="flex items-center">
            <Star />
            <Star />
            <Star />
            <Star />
            <Star />
          </div> */}
      </div>
      <AddToCartBtn food={food} />
    </div>
  );
}
