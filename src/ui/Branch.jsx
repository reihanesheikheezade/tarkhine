function Branch({ item }) {
  return (
    <div className="flex flex-col md:flex-row  border border-neutralColor-500 rounded-md overflow-hidden ">
     
        <img src={item.srcImg} alt="" className="w-full max-h-[280px]  object-cover" />
   

      <div className="w-full  flex flex-col items-center justify-center gap-y-3   mx-auto p-4">
        <h4 className="text-neutralColor-800 text-xs sm:text-sm lg:text-lg xl:text-xl font-medium xl:font-semibold text-center  ">
          {item.title}
        </h4>
        <div className=" space-y-2 text-[10px] sm:text-xs lg:text-base xl:text-lg font-semibold md:font-normal text-neutralColor-700  text-center  md:mt-1">
          <p>{item.addres}</p>
          <p>{item.phoneNumber}</p>
          <p>{item.workTime}</p>
        </div>
      </div>
    </div>
  );
}

export default Branch;
