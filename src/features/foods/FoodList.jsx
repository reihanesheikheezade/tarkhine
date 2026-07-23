import Loader from "../../ui/Loader";
import { useFoods } from "./useFoods";
import FoodItem from "./FoodItem";

function FoodList({ foodType }) {
  // const query = "category=iraniFoods";
  const { isLoading, foods } = useFoods();
  const sameCategoryFoods = foods.filter(
    (food) => food.category === foodType.categoryFood,
  );





  if (isLoading) return <Loader />;
  return (
    <div className={` $`}>
      <div className={`flex items-center justify-between pt-12 mb-3.5 ${foodType.title === "غذاهای ایرانی" && "pt-12" }`}>
        <h4
          id={foodType.categoryFood}
          className="text-base xl:text-xl font-bold text-neutralColor-800 
            "
        >
          {foodType.title}
        </h4>
   
      </div>

      <div className={` grid grid-cols-1 md:grid-cols-2 gap-y-3 md:gap-6  ${foodType.categoryFood === "drinks" && "mb-64 sm:mb-80  lg:mb-72"} `}>
        {sameCategoryFoods.map((food) => {
          return <FoodItem key={food.id} food={food} foodType={foodType} />;
        })}
      </div>
    </div>
  );
}

export default FoodList;
