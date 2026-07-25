import { AiOutlineUser } from "react-icons/ai";
import { motion } from "framer-motion";
import AnimatedSection from "../../ui/AnimatedSection";

function RestaurantInfo() {
  return (
    <div  className=" w-full flex flex-col   md:flex-row  md:justify-between   gap-y-14 bg-mobileInfo  md:bg-desktopInfo bg-cover overflow-hidden   text-mainWhite  py-9 px-14  xl:px-24 md:py-12 ">
      <AnimatedSection mobileDirection="right" className="flex-1">
        <Description />
      </AnimatedSection>

      <AnimatedSection desktopDirection="left"  className="flex-1 flex items-center justify-center md:justify-end  ">
        <Properties />
      </AnimatedSection>
    </div>
  );
}

export default RestaurantInfo;

function Description() {
  return (
    <div className=" flex flex-col justify-between gap-y-3 ">
      <h4 className="text-base font-normal xl:text-xl xl:font-bold ">
        رستوران‌های زنجیره‌ای ترخینه
      </h4>
      <p className=" text-xs  xl:text-base  text-justify leading-5 md:mb-6 lg:mb-10  ">
        مهمان‌نوازی یکی از مهم‌ترین مشخصه‌های ایرانیان است و باعث افتخار ماست که
        بیش از 20 سال است خدمت‌گزار مردم شریف ایران هستیم. ما در رستوران‌های
        زنجیره‌ای ترخینه همواره تلاش کردیم که در محیطی اصیل بر پایه معماری و
        طراحی مدرن در کنار طبیعتی دلنواز، غذایی سالم و درخور شان شما عزیزان
        ارائه دهیم.
      </p>
      <div className="flex justify-end ">
        <button className="w-[9.5rem]  xl:w-44 flex items-center justify-center gap-x-2 rounded  text-xs font-normal xl:text-sm xl:font-medium p-2 xl:px-4 xl:py-1.5 border border-mainWhite">
          اطلاعات بیشتر
          <span>
            <img
              src="/Images/arrow-left-white.svg"
              alt=""
              className="w-3 h-3"
            />
          </span>
        </button>
      </div>
    </div>
  );
}

function Properties() {
  return (
    <div className="w-full max-w-[27rem] md:w-64 xl:w-80">
      <div className="flex flex-col gap-y-14  text-xs xl:text-sm font-normal ">
        <div className="w-full flex items-center justify-between   ">
          <span className="flex flex-col items-center gap-y-3 xl:gap-y-2.5">
            {/* <img src="/Images/User.svg" alt="" className="w-9 h-9 xl:w-12 xl:h-12 "  /> */}
            <img
              src="/Images/user1.svg"
              alt=""
              className="w-9 h-9 xl:w-12 xl:h-12 "
            />
            {/* <AiOutlineUser className="w-9 h-9 xl:w-12 xl:h-12 "  /> */}
            <span>پرسنلی مجرب و حرفه‌ای</span>
          </span>
          <span className="flex flex-col items-center gap-y-3 xl:gap-y-2.5">
            <img
              src="/Images/diagram.svg"
              alt=""
              className="w-9 h-9 xl:w-12 xl:h-12"
            />
            <span>کیفیت بالای غذاها</span>
          </span>
        </div>
        <div className="w-full flex items-center justify-between ">
          <span className="flex flex-col items-center gap-y-3 xl:gap-y-2.5">
            <img
              src="/Images/home-wifi.svg"
              alt=""
              className="w-9 h-9 xl:w-12 xl:h-12"
            />
            <span>محیطی دلنشین و آرام</span>
          </span>
          <span className="flex flex-col items-center gap-y-3 xl:gap-y-2.5 ml-2.5 ">
            <img
              src="/Images/menu-board.svg"
              alt=""
              className="w-9 h-9 xl:w-12 xl:h-12"
            />
            <span>منوی متنوع</span>
          </span>
        </div>
      </div>
    </div>
  );
}
