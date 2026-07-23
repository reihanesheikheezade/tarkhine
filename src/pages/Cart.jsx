import Position from "../ui/Position";
import EmptyCart from "../features/cart/EmptyCart";
import Footer from "../features/footer/Footer";

import {
  toPersianNumbers,
  toPersianNumbersWithComma,
} from "../utils/toPersianNumbers";
import truncateText from "../utils/truncateText";
import { FaMinus, FaPlus, FaRegUser } from "react-icons/fa6";
import Star from "../ui/Star";
import { BsTrash3 } from "react-icons/bs";
import { useCart } from "../features/cart/useCart";

function Cart() {
  const { cart, updateQuantity, removeCartItem } = useCart();

  if (!cart.length) return <EmptyCart />;

  return (
    <>
      <div className="flex flex-col items-start max-w-[76.5rem] mx-auto px-5 xl:px-0 xl:mb-20">
        <Position />
        <section className="w-full flex items-start gap-x-6">
          {/* <div className="hidden w-3/5  bg-red-100 xl:flex flex-col gap-y-4  border border-neutralColor-400 rounded-lg p-6 overflow-y-auto"> */}
          <div className="hidden w-3/5 max-h-96 xl:flex flex-col gap-y-4  border border-neutralColor-400 rounded-lg p-6  overflow-y-auto">
            {cart.map((cItem) => (
              <div
                key={cItem.id}
                className="w-full h-32  flex  rounded-lg   border border-neutralColor-400 "
              >
                {/* Image */}
                <img
                  src={cItem.srcImg}
                  className="w-1/4   object-cover"
                  alt="irani-food"
                />
                {/* Description */}
                <div className=" w-3/4 py-4 px-4 text-neutralColor-800 space-y-2.5">
                  {/* row 1 */}
                  <div className="flex items-center text-[0.625rem] font-bold   ">
                    <span className="flex-1 text-xs font-normal xl:text-lg xl:font-semibold">
                      {cItem.name}
                    </span>
                    {cItem.discount && (
                      <>
                        <span className="text-neutralColor-500 xl:text-base font-normal line-through xl:hidden">
                          {toPersianNumbersWithComma(
                            cItem.price * (1 - cItem.discount / 100),
                          )}
                        </span>
                        <span className="w-8 h-5  mr-2 text-error xl:text-xs bg-[#FFF2F2] rounded-xl flex items-center justify-center   xl:font-bold xl:hidden">
                          %{toPersianNumbers(cItem.discount)}
                        </span>
                      </>
                    )}
                  </div>
                  {/* row 2 */}
                  <div className="flex items-start justify-between text-[0.625rem] font-bold">
                    <div className=" xl:text-sm xl:font-normal xl:w-56 ">
                      <span className="hidden xl:block text-nowrap">
                        {cItem.desc}
                      </span>
                    </div>
                    {cItem.discount && (
                      <div className=" hidden xl:flex xl:items-center">
                        <span className="text-neutralColor-500 xl:text-sm font-normal line-through">
                          {toPersianNumbersWithComma(
                            cItem.price * (1 - cItem.discount / 100),
                          )}
                        </span>
                        <span className="w-8 h-5 xl:w-9 xl:h-6  mr-4 text-error text-xs bg-[#FFF2F2] rounded-xl flex items-center justify-center   xl:font-bold">
                          %{toPersianNumbers(cItem.discount)}
                        </span>
                      </div>
                    )}
                  </div>
                  {/* row 3 */}
                  <div className="w-full flex items-center justify-between">
                    <div className="flex items-center gap-x-4 text-primary font-medium bg-tint-100 px-2 py-1.5 rounded-md">
                      <button
                        className=""
                        onClick={() =>
                          updateQuantity({
                            id: cItem.id,
                            quantity: cItem.quantity + 1,
                          })
                        }
                      >
                        <FaPlus className="w-2.5 h-2.5 " />
                      </button>
                      <span className="text-sm">{cItem.quantity}</span>
                      <button
                        className=""
                        onClick={() =>
                          updateQuantity({
                            id: cItem.id,
                            quantity: cItem.quantity - 1,
                          })
                        }
                      >
                        {cItem.quantity === 1 ? (
                          <span onClick={() => removeCartItem(cItem.id)}>
                            <BsTrash3 className="w-3.5 h-3.5" />
                          </span>
                        ) : (
                          <FaMinus
                            className="w-2.5 h-2.5"
                            onClick={() =>
                              updateQuantity({
                                id: cItem.id,
                                quantity: cItem.quantity,
                              })
                            }
                          />
                        )}
                      </button>
                    </div>
                    <span className="xl:text-base font-normal hidden xl:flex justify-end">
                      {cItem.discount
                        ? toPersianNumbersWithComma(
                            cItem.price * (1 - cItem.discount / 100),
                          )
                        : toPersianNumbersWithComma(cItem.price)}
                      تومان
                    </span>
                  </div>
                  {/* row 4 */}
                </div>
              </div>
            ))}
          </div>
          <div className="xl:w-2/5  w-full max-h-[26.375rem]  border border-neutralColor-400 rounded-lg flex flex-col items-center  p-6 mb-6 xl:mb-0">
            {/* mobile cart items  =>  xl:hidden  */}
            <div className="xl:hidden w-full max-h-[11.75rem] flex flex-col gap-y-0.5 overflow-y-auto mb-3 ">
              {cart.map((cItem) => (
                <div
                  key={cItem.id}
                  className="bg-neutralColor-100  flex justify-between items-center p-2 rounded"
                >
                  <div className="flex flex-col gap-y-1">
                    <span className="text-xs font-normal text-neutralColor-800">
                      {cItem.name}
                    </span>
                    <span className="text-neutralColor-700 text-[0.625rem] ">
                            {cItem.discount
                        ? toPersianNumbersWithComma(
                            cItem.price * (1 - cItem.discount / 100),
                          )
                        : toPersianNumbersWithComma(cItem.price)}
                      
                      <span className="mr-1">تومان</span>
                    </span>
                  </div>
                  <div className="flex  gap-x-5 items-center bg-tint-100 px-2 py-1.5 rounded-md">
                    <div className="flex items-center gap-x-4 text-primary font-medium">
                      <button
                        className=""
                        onClick={() =>
                          updateQuantity({
                            id: cItem.id,
                            quantity: cItem.quantity + 1,
                          })
                        }
                      >
                        <FaPlus className="w-2 h-2 " />
                      </button>

                      <span className="text-xs">{cItem.quantity} </span>
                      <button className="">
                        {cItem.quantity === 1 ? (
                          <span onClick={() => removeCartItem(cItem.id)}>
                            <BsTrash3 className="w-3 h-3" />
                          </span>
                        ) : (
                          <FaMinus
                            className="w-2 h-2"
                            onClick={() =>
                              updateQuantity({
                                id: cItem.id,
                                quantity: cItem.quantity - 1,
                              })
                            }
                          />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {/*  */}
            <div className=" hidden xl:flex w-full  items-center justify-between border-b border-b-neutralColor-400 py-3.5 text-base font-normal">
              <span className="text-neutralColor-800 ">سبد خرید (۴)</span>
            </div>
            <div className="w-full flex items-center justify-between border-y border-y-neutralColor-400 py-3.5 text-sm font-normal">
              <span className="text-neutralColor-800">تخفیف محصولات</span>
              <p className="text-neutralColor-700">
                <span>۶۳٬۰۰۰</span>
                <span className="mr-1">تومان</span>
              </p>
            </div>
            <div className="w-full flex items-center justify-between border-b border-b-neutralColor-400 py-3.5 text-sm font-normal">
              <span className="text-neutralColor-800">هزینه ارسال</span>
              <p className="text-neutralColor-700">
                <span>۰</span>
                <span className="mr-1">تومان</span>
              </p>
            </div>
            <div className="w-full flex items-center justify-between py-3.5 text-sm font-normal mb-1">
              <span className="text-neutralColor-800">مبلغ قابل پرداخت</span>
              <p className="text-primary">
                <span>۵۴۲٬۰۰۰</span>
                <span className="mr-1">تومان</span>
              </p>
            </div>
            <button className="w-full bg-primary rounded flex items-center justify-center gap-x-1.5 text-mainWhite text-xs font-normal xl:text-base xl:font-medium py-2.5">
              {/* <span>
                <FaRegUser className="w-4 h-4 md:w-5 md:h-5 xl:w-6 xl:h-6 " />
              </span> */}
              <span>پرداخت</span>
            </button>
          </div>
        </section>
      </div>

      <div className="w-full hidden xl:block">
        <Footer />
      </div>
    </>
  );
}

export default Cart;
