import FoodList from "../foods/FoodList";

function MenuContent({ foodsType  }) {
  return (
    <div className=" w-full max-w-[1224px] ">
      <div className="">
        {Object.entries(foodsType).map(([key, value]) =>
          value.map((type) => <FoodList key={type.title} foodType={type}  />),
        )}

        {/* {foodsType.map((foodType) => (
          <FoodList key={foodType.title} foodType={foodType} />
        ))} */}
      </div>
    </div>
  );
}

export default MenuContent;
