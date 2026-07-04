function RestaurantInfo() {
  return (
    <div className="flex flex-col xl:flex-row xl:items-center gap-y-6 xl:gap-x-[14.5rem] bg-mobileInfo xl:bg-desktopInfo bg-cover  w-full h-[21.2rem] xl:h-[24.4rem] text-mainWhite py-4 px-5 xl:px-[6.8rem] xl:py-12 ">
      <div className="xl:w-2/5">
        <h4 className="text-base font-normal xl:text-2xl xl:font-bold mb-2.5 xl:mb-6">
          رستوران‌های زنجیره‌ای ترخینه
        </h4>
        <p className="font-bold text-[0.625rem] xl:text-xl xl:font-normal text-justify leading-5 mb-2.5 xl:mb-4">
          مهمان‌نوازی یکی از مهم‌ترین مشخصه‌های ایرانیان است و باعث افتخار ماست
          که بیش از 20 سال است خدمت‌گزار مردم شریف ایران هستیم. ما در
          رستوران‌های زنجیره‌ای ترخینه همواره تلاش کردیم که در محیطی اصیل بر
          پایه معماری و طراحی مدرن در کنار طبیعتی دلنواز، غذایی سالم و درخور شان
          شما عزیزان ارائه دهیم.
        </p>
        <div className="flex justify-end">
          <button className="w-[9.5rem] xl:w-[11.5rem] flex items-center justify-center gap-x-2 rounded  text-xs font-normal xl:text-base xl:font-medium p-2 xl:px-4 xl:py-1.5 border border-mainWhite">
            اطلاعات بیشتر
            <span>
              <img
                src="/Images/arrow-left-white.svg"
                alt=""
                className="w-3 h-3 xl:w-4 xl:h-4"
              />
            </span>
          </button>
        </div>
      </div>
      <div className="xl:w-2/5 flex flex-col gap-y-4 xl:gap-y-10 text-xs xl:text-lg font-normal ">
        <div className="flex items-center justify-between xl:justify-center xl:gap-x-20">
          <span className="flex flex-col items-center gap-y-1.5 xl:gap-y-2.5">
            <img src="/Images/user.svg" alt="" className="w-6 h-6 xl:w-12 xl:h-12"  />
            <span>پرسنلی مجرب و حرفه‌ای</span>
          </span>
          <span className="flex flex-col items-center gap-y-1.5 xl:gap-y-2.5">
            <img src="/Images/diagram.svg" alt="" className="w-6 h-6 xl:w-12 xl:h-12" />
            <span>کیفیت بالای غذاها</span>
          </span>
        </div>
        <div className="flex items-center justify-between xl:justify-center xl:gap-x-28 px-2 ">
          <span className="flex flex-col items-center gap-y-1.5 xl:gap-y-2.5">
            <img src="/Images/home-wifi.svg" alt="" className="w-6 h-6 xl:w-12 xl:h-12" />
            <span>محیطی دلنشین و آرام</span>
          </span>
           <span className="flex flex-col items-center gap-y-1.5 xl:gap-y-2.5 ">
            <img src="/Images/menu-board.svg" alt="" className="w-6 h-6 xl:w-12 xl:h-12"  />
            <span>منوی متنوع</span>
          </span>
        </div>
      </div>
    </div>
  );
}

export default RestaurantInfo;
