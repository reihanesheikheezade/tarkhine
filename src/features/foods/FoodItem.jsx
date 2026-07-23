import { useState } from "react";
import DescreptionFood, { FoodActions } from "./DescreptionFood";
import Modal from "../../ui/Modal";
import { useNavigate } from "react-router-dom";

function FoodItem({ food }) {
  const navigate = useNavigate();

  return (
    <div className={``}>
      <div
        key={food.id}
        className="h-[120px] w-full  lg:h-[158px] flex items-stretch rounded-lg overflow-hidden  border border-neutralColor-400   "
        onClick={(e) => {
          const exceptionId = ["favoritesBtn", "addToCartBtn"];
          const shouldIgnoreClick = exceptionId?.some((id) =>
            e.target.closest(`#${id}`),
          );
          if (!shouldIgnoreClick) {
            navigate(`/menu/${food.category}/${food.id}`);
          }
        }}
      >
        {/* Image */}
        <img
          src={food.srcImg}
          className="w-[120px]  md:w-[169px] object-cover"
          alt="irani-food"
        />
        {/* Description */}
        <DescreptionFood food={food} />
      </div>
    </div>
  );
}

export default FoodItem;

// function FoodInfoModal({ food }) {
//   return (
//     <div className="w-full ">
//       <div className="w-full flex flex-row justify-start gap-x-6 ">
//         <div className="xl:w-[15rem] flex items-center justify-center">
//           <img
//             src={food.srcImg}
//             alt={food.name}
//             className="w-full object-cover  rounded-lg  "
//             //  className="w-[120px]  md:w-[169px] h-full object-cover"
//           />
//         </div>
//         <div className=" flex-1 flex flex-col gap-y-2 mt-10 ">
//           <p className="font-bold text-sm md:text-lg">{food.name}</p>
//           <p className="font-medium text-xs md:text-sm">{food.desc}</p>
//           <div className="w-40 mt-5">
//             <FoodActions food={food} />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
