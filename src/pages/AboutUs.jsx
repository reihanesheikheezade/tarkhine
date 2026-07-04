function AboutUs() {
  return (
    <div className="max-w-screen-2xl mx-auto  ">
      <div className="relative w-full h-44 lg:h-[336px]  bg-[url('/Images/about-us-Slider.jpg')] sm:bg-[url('/Images/about-us-Slider-des.jpg')] bg-cover bg-center  bg-no-repeat">
        <p className="text-tint-100 md:text-xl lg:text-2xl font-bold absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 ">
          درباره ترخینه بیشتر بدانید!
        </p>
      </div>
      <section className=" p-5  ">
        <div className=" w-full max-w-[76.5rem]  mx-auto border border-green-400 mb-4 md:mb-12 bg-red-50 overflow-hidden">
          <h1 className="text-neutralColor-800 text-base md:text-2xl font-bold mt-4">
            درباره ما
          </h1>
          <p className=" text-[10px] font-medium md:text-xl md:font-normal md:flex md:flex-row-reverse md:items-start md:gap-x-5 text-justify  ">
            <img
              src="/Images/about-us-mobile.jpg"
              alt=""
              className=" md:hidden w-2/5   object-contain   mr-4 float-left"
            />
            <img
              src="/Images/about-us-desc.jpg"
              alt=""
              className="hidden md:block w-2/5 object-contain  mr-4 float-left"
            />
            رستوران‌های زنجیره‌ای ترخینه در سال ۱۳۶۸ افتتاح گردیده‌اند و در طی
            این سال‌ها همواره با ارائه غذاهای باکیفیت و سرویس سریع و به موقع در
            تلاش برای جلب رضایت مشتریان خود بوده‌اند. در طی این سال‌ها اولویت
            جلب رضایت مشتریان بوده است.دراین خصوص ترخینه همیشه در تلاش بوده تا
            در طی این زمان‌ها کیفیت غذاهای خود را در بهترین حالت نگه داشته و حتی
            با نوسانات قیمت‌های مواد اولیه در بازار قیمت خود را ثابت نگه داشته
            است. ترخینه شعبات خودرا افتتاح کرده که بسیار شیک و مدرن می‌باشند و
            برای برگزاری جشن‌های کوچک و بزرگ شما مشتریان عزیز توانایی پذیرایی با
            کیفیت بالا را دارند. سالن پذیرایی شعبات در دو طبقه مجزا به همراه راه
            پله مدرن و آسانسور برای افراد کم‌توان و سالخورده آماده ارائه سرویس
            به شما عزیزان می‌باشند. چشم انداز: در آینده ای نزدیک تالار پذیرایی
            شعبات راه اندازی شده و آماده برگزاری جشن‌ها و مراسم‌های بزرگ شما
            خواهند بود . به امید آن روز که همه ایرانیان سالم و سلامت باشند.
          </p>
          {/* <div className="w-full">
              <img src="/Images/about-us-mobile.jpg" alt="" className="md:hidden w-full  object-cover h-[120px]" />
              <img src="/Images/about-us-desc.jpg" alt="" className="hidden md:block"/>
            </div> */}
        </div>
      </section>
    </div>
  );
}

export default AboutUs;
