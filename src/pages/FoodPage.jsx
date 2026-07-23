import { useNavigate, useParams } from "react-router-dom";
import { useFood } from "../features/foods/useFoods";
import AddToCartBtn from "../ui/AddToCartBtn";
import {
  toPersianNumbers,
  toPersianNumbersWithComma,
} from "../utils/toPersianNumbers";
import { IoChevronBack } from "react-icons/io5";
import { useCart } from "../features/cart/useCart";

function FoodPage() {
  const { id } = useParams();

  const { food } = useFood(id);
  const { cart } = useCart();
  const navigate = useNavigate();

  const numberOfCartItem = cart?.reduce(
    (acc, curr) => acc + Number(curr.quantity),
    0,
  );

  if (!food) return <p>Loading...</p>;

  return (
    <div className="flex items-center justify-center  bg-gradient-to-br from-white via-gray-100 to-gray-300">
      <div className="flex flex-col  w-[31rem] h-screen relative">
        <div className=" relative overflow-hidden">
          <img
            src={food.srcImg}
            alt={food.name}
            className="w-full animate-zoom"
          />

          <button
            onClick={() => navigate(-1)}
            className="absolute top-3 left-3 w-11 h-11 rounded-lg bg-black/30 bg-gray-400/30 backdrop-blur-lg border shadow-sm border-white/10  flex items-center justify-center text-white"
          >
            <IoChevronBack size={20} />
          </button>
        </div>
        {/* dsecription */}
        <div
          className=" w-full h-[21.5rem]  absolute bottom-0 py-12 px-5 xl:px-8  rounded-t-[30px]  shadow-lg  bg-gradient-to-br from-white/80 via-gray-100/60 to-gray-300/40 backdrop-blur-2xl border border-white/20"
          // style={{
          //   background:
          //     "radial-gradient(circle at 30% 20%, #FFFFFF 0%, #ECECEC 55%, #F8F8F8 100%)",
          // }}
        >
          <p className="font-bold">{food.name}</p>
          <div className="flex items-center justify-between mt-10">
            <AddToCartBtn food={food} location="food" />
            <div>
              {food.discount && (
                <div className="flex">
                  <span className="text-neutralColor-500 lg:text-lg font-normal line-through">
                    {toPersianNumbersWithComma(food.price)}
                  </span>
                  <span className="w-8 h-5  mr-2 text-error lg:text-sm bg-[#FFF2F2] rounded-xl flex items-center justify-center   xl:font-bold">
                    %{toPersianNumbers(food.discount)}
                  </span>
                </div>
              )}
              <span className="lg:text-base font-normal">
                {food.discount
                  ? toPersianNumbersWithComma(
                      food.price * (1 - food.discount / 100),
                    )
                  : toPersianNumbersWithComma(food.price)}
                تومان
              </span>
            </div>
          </div>
          <p className="text-sm  mt-10">{food.desc}</p>
          <div className=" w-full h-24 flex justify-center items-center absolute bottom-0 right-0  px-4  rounded-t-[30px]  bg-gradient-to-br from-white via-gray-100 to-gray-400 shadow-2xl shadow-gray-500">
            {cart.length ? (
              <div className="w-full flex  gap-x-5">
                <button
                  onClick={() => navigate("/cart")}
                  className="w-2/3 flex items-center justify-center gap-x-2 bg-primary text-tint-100 py-3.5 px-2 font-bold text-xs lg:text-sm rounded-md"
                >
                  <span className=" w-6 h-6 bg-tint-100 text-xs lg:text-sm text-primary font-bold rounded-xl flex items-center justify-center">
                    {numberOfCartItem}
                  </span>
                  <span>مشاهده سبد خرید</span>
                </button>
                <button
                  onClick={() => navigate(-1)}
                  className="w-1/3 border border-primary text-primary bg-tint-100 py-3.5  px-2 font-bold text-xs lg:text-sm rounded-md"
                >
                  مشاهده منو
                </button>
              </div>
            ) : (
              <button
                onClick={() => navigate("/menu")}
                className="bg-primary w-full text-white text-xs lg:text-sm font-bold py-4 px-2 rounded-lg"
              >
                مشاهده منو
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default FoodPage;
