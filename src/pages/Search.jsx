import React, { useEffect, useState } from "react";
import { IoChevronBack } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import { useFoods } from "../features/foods/useFoods";
import FoodItem from "../features/foods/FoodItem";

function Search() {
  const [searchValue, setSearchValue] = useState("");
  const { foods } = useFoods();
  const navigate = useNavigate();
  let filteredFoods = [];
  filteredFoods = foods.filter(
    (food) =>
      food.name
        .trim()
        .toLowerCase()
        .includes(searchValue?.trim().toLowerCase()) ||
      food.desc
        .trim()
        .toLowerCase()
        .includes(searchValue?.trim().toLowerCase()),
  );
  if (searchValue === "") filteredFoods = [];

  // useEffect(() => {

  // }, [searchValue]);

  return (
    <div className="min-h-screen flex  justify-center bg-gradient-to-br from-white via-gray-100 to-gray-300 px-2.5">
      <div className=" flex flex-col   gap-y-7  w-[32rem]  relative ">
        <section className="w-full space-y-8">
          <div className="w-full flex items-center justify-between  pt-6">
            <p className="flex-1 text-center font-bold">جست و جو </p>
            <IoChevronBack onClick={() => navigate(-1)} size={20} />
          </div>
          <div>
            <button className=" w-full flex items-center bg-tint-100 rounded-md pr-1 pl-6 ">
              <img
                src="/Images/Search.svg"
                alt="search"
                className="w-10 h-10 "
              />
              <input
                type="text"
                placeholder="محصول مورد نظر خود را جستجو کنید ..."
                onChange={(e) => setSearchValue(e.target.value)}
                className=" py-3.5 bg-transparent flex-1 outline-none border-none text-sm"
              />
            </button>
          </div>
        </section>

        {/* ---------------serched itemes--------------- */}
        <section className="w-full flex flex-col gap-y-3">
          {!filteredFoods.length && searchValue ? (
            <p className="text-center">هیچ محصولی یافت نشد.</p>
          ) : (
            filteredFoods.map((item) => <div className="shadow-md"> <FoodItem food={item} /></div>
          
          )
          )}
        </section>
      </div>
    </div>
  );
}

export default Search;
