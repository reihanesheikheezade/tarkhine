import Loader from "../../ui/Loader";
import { useFoods } from "./useFoods";
import FoodItem from "./FoodItem";

function FoodList({ foodType }) {
  // const query = "category=iraniFoods";
  const { isLoading, data: foods } = useFoods(foodType.categoryFood);

  if (isLoading) return <Loader />;

  return (
    <div>
      {foodType.title !== "غذاهای ایرانی" && (
        <h4
          id="food"
          className="text-base xl:text-2xl font-bold text-neutralColor-800 scroll-mt-16 md:scroll-mt-[6rem] xl:scroll-mt-[7.2rem] my-3 xl:my-5"
        >
          {foodType.title}
        </h4>
      )}
      <div className=" grid grid-cols-1 md:grid-cols-2 gap-y-3 md:gap-6 ">
        {foods.map((food) => {
          return (
         <FoodItem food={food} foodType={foodType}/>
          );
        })}
      </div>
    </div>
  );
}

export default FoodList;
