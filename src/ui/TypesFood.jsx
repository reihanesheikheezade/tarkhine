

function TypesFood() {
  const option = [
    { srcImg: "Images/image.svg", label: "غذای اصلی" },
    { srcImg: "Images/image2.svg", label: "پیش غذا" },
    { srcImg: "Images/image3.svg", label: "دسر" },
    { srcImg: "Images/drink.png", label: "نوشیدنی" },
  ];

  return (
    <div className="w-full flex flex-col md:flex-row md:justify-center gap-x-6 gap-y-[8rem] md:gap-y-0   mt-20 xl:mt-[8.5rem] ">
      <div className=" flex items-center  gap-6 md:w-1/2 ">
        {option.slice(0, 2).map((item) => (
          <TypeFood item={item} />
        ))}
      </div>
      <div className="flex items-center gap-6 md:w-1/2">
        {option.slice(2, 4).map((item) => (
          <TypeFood item={item} />
        ))}
      </div>
    </div>
  );
}

export default TypesFood;

function TypeFood({ item }) {
  return (
    <div className="w-full h-20   xl:h-[150px] bg-primary  rounded-lg relative shadow-lg  ">
      <span
        className={` w-[7.5rem] h-[7.5rem] sm:w-[8.5rem] sm:h-[8.5rem] md:w-[8rem] md:h-[8rem]  xl:h-[15.5rem] xl:w-[220px] block my-auto pt-2 absolute  left-1/2 -translate-x-1/2 bottom-[1.6rem] xl:bottom-[0.5rem] xl:-top-3/4  `}
      >
        <img src={item.srcImg} className="w-full h-auto" />
      </span>
      <div className=" flex items-center justify-center w-24 sm:w-[8rem] h-[2.2rem] md:w-24 lg:w-[8rem] xl:w-[9.7rem] xl:h-[2.7rem]  bg-neutralColor-200 absolute left-1/2 -translate-x-1/2 -bottom-6 rounded-lg text-xs xl:text-base text-neutralColor-800 font-semibold">
        {item.label}
      </div>
    </div>
  );
}
