import { FaMinus, FaPlus } from "react-icons/fa6";
import { useCart } from "../features/cart/useCart";
import { BsTrash3 } from "react-icons/bs";

function AddToCartBtn({ food, location = "menu" }) {
  const { cart, addToCart, updateQuantity, removeCartItem } = useCart();
  const cartItem = cart?.find((cItem) => cItem.id === food.id);

  return (
    <div id="addToCartBtn">
      {cartItem ? (
        <div
          className={`flex items-center gap-x-4 text-primary font-medium bg-tint-100  px-2 py-1 rounded-md ${location !== "menu" && "!bg-primary py-1.5"}`}
        >
          <button
            className={`   ${location !== "menu" && " w-6 h-6 text-primary  bg-tint-100 flex items-center justify-center rounded-md "} `}
            onClick={() =>
              updateQuantity({
                id: cartItem.id,
                quantity: cartItem.quantity + 1,
              })
            }
          >
            <FaPlus className="w-2 h-2 md:w-3 md:h-3  " />
          </button>
          <span
            className={`text-xs md:text-base ${location !== "menu" && "text-tint-100"}  `}
          >
            {cartItem?.quantity}
          </span>
          <button
            className={` ${location !== "menu" && "text-tint-100"} `}
            onClick={() => {
              if (cartItem.quantity === 1) {
                removeCartItem(cartItem.id);
              } else {
                updateQuantity({
                  id: cartItem.id,
                  quantity: cartItem.quantity - 1,
                });
              }
            }}
          >
            {cartItem.quantity === 1 ? (
              <span>
                <BsTrash3 className="w-2.5 h-2.5 md:w-3.5 md:h-3.5 " />
              </span>
            ) : (
              <FaMinus className="w-2 h-2  lg:w-3 lg:h-3 " />
            )}
          </button>
        </div>
      ) : (
        <button
          onClick={() => addToCart(food)}
          className={`p-2.5 px-2.5 xl:px-5 xl:py-2 rounded-lg bg-primary text-mainWhite text-[10px] font-bold lg:text-sm lg:font-medium `}
        >
          افزودن به سبد خرید
        </button>
      )}
    </div>
  );
}

export default AddToCartBtn;
