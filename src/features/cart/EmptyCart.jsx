import { useNavigate } from "react-router-dom";

function EmptyCart() {
  const navigate = useNavigate();
  return (
    <div className=" relative w-full h-[26.375rem] border border-neutralColor-400 rounded-lg flex items-center justify-center mb-20 xl:mb-0">
      <div className=" bg-spider w-[12.5rem]  h-48 xl:w-[20.315rem] xl:h-[19.5rem] bg-cover bg-no-repeat opacity-35 flex items-center"></div>
      <div className="absolute z-10 flex flex-col items-center gap-y-4  top-1/2 -translate-y-1/2 left-1/2 mt-7 -translate-x-1/2 ">
        <span className="block w-full text-neutralColor-700 text-xs xl:text-xl  font-normal text-nowrap  text-center">
          شما در حال حاضر هیچ سفارشی ثبت نکرده‌اید!
        </span>
        <button
          onClick={() => navigate("/menu")}
          className="w-[9.5rem] h-8 xl:w-[11.5rem] xl:h-10 text-primary text-xs font-normal xl:text-base xl:font-medium border border-primary rounded "
        >
          منوی رستوران
        </button>
      </div>
    </div>
  );
}

export default EmptyCart;
