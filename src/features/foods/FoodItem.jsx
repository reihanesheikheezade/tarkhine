import DescreptionFood from "./DescreptionFood";

function FoodItem({food,foodType}) {
  return (
    <div
      key={food.id}
      className="h-[120px]  lg:h-[158px] flex items-stretch rounded-lg overflow-hidden  border border-neutralColor-400 "
    >
      {/* Image */}
      <img
        src={food.srcImg}
        className="w-[120px]  md:w-[169px] object-cover"
        alt="irani-food"
      />
      {/* Description */}
      <DescreptionFood food={food} categoryFood={foodType.categoryFood} />
    </div>
  );
}

export default FoodItem;
