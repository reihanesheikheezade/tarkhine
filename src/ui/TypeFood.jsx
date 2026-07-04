function TypeFood() {
  const option = [
    { srcImg: "Images/image.svg", label: "غذای اصلی" },
    { srcImg: "Images/image2.svg", label: "پیش غذا" },
    { srcImg: "Images/image3.svg", label: "دسر" },
    { srcImg: "Images/image4.svg", label: "نوشیدنی" },
  ];


  
  return (
    <div className=" grid grid-rows-2 grid-cols-2 gap-x-4 gap-y-[7.5rem]   xl:flex xl:items-center xl:justify-center  xl:gap-x-6 xl:gap-y-0 mt-20 xl:mt-[8.5rem] ">
      {option.map((item) => (
        <div key={item.label} className="">
          <div className="w-[9.5rem] h-20 xl:w-72 xl:h-40 bg-primary rounded-lg relative shadow-lg  ">
            <span className={` w-32 h-32  xl:w-[15.5rem] xl:h-[15.5rem] block my-auto pt-2 absolute  left-1/2 -translate-x-1/2 bottom-[1.6rem] xl:-top-3/4 ${item.label === "نوشیدنی" ? "w-28 h-auto xl:-top-60 " :""} `}>
              <img src={item.srcImg} className="w-full h-auto" />
            </span>
            <div className=" flex items-center justify-center w-24 h-[2.4rem] xl:w-[9.7rem] xl:h-12 bg-neutralColor-200 absolute left-1/2 -translate-x-1/2 -bottom-6 rounded-lg text-xs xl:text-xl text-neutralColor-800 font-semibold">
              {item.label}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TypeFood;

// w-[9.5rem] h-20


// !xl:-top-48  !bottom-5 !w-28 !h-auto