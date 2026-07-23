import { useNavigate } from "react-router-dom";
import { useCart } from "../features/cart/useCart";

function Position() {
  const { cart, removeCart } = useCart();
  const navigate = useNavigate();
  return (
    <div className="w-full flex flex-col items-center ">
      {/* mobile */}
      <div className="md:hidden w-full flex items-center justify-between my-6 ">
        <button onClick={() => navigate(-1)}>
          <img
            src="/Images/arrow-left.svg"
            alt=""
            className="w-5 h-5 rotate-180"
          />
        </button>
        <span className="text-base font-bold text-neutralColor-800 ">
          سبد خرید
        </span>
        <button onClick={() => navigate(-1)}>
          <img src="/Images/trash.svg" alt="trash-icon" className="w-5 h-5" />
        </button>
      </div>
      {/* desktop */}
      <div className=" hidden md:flex items-center gap-x-2 my-10  ">
        <div className="flex items-center gap-x-1">
          <img src="/Images/position/shopping-cart.svg" alt="" />
          <span className="text-primary text-base font-bold">سبدخرید</span>
        </div>
        <span className="w-52  border-b-2 border-dashed border-neutralColor-400"></span>
        <div className="flex items-center gap-x-1">
          <img src="/Images/position/tick-square.svg" alt="" />
          <span className="text-sm font-normal text-neutralColor-400">
            تکمیل اطلاعات
          </span>
        </div>
        <span className="w-52  border-b-2 border-dashed border-neutralColor-400"></span>
        <div className="flex items-center gap-x-1">
          <img src="/Images/position/wallet-2.svg" alt="" />
          <span className="text-sm font-normal text-neutralColor-400">
            پرداخت
          </span>
        </div>
      </div>
    </div>
  );
}

export default Position;
