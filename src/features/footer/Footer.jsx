import SendMessage from "./SendMessage";

function Footer() {
  return (
    <div className=" max-w-screen-2xl mx-auto bg-mobileFooter xl:bg-desktopFooter  bg-no-repeat bg-cover bg-right  w-full h-[9.5rem] xl:h-80 flex gap-x-20 xl:gap-x-48 text-mainWhite xl:text-neutralColor-300 overflow-hidden mt-6 xl:mt-12 pt-5 xl:pt-8 pr-5 xl:px-[6.81rem] xl:px-24 ">
      <div className=" flex flex-col items-start gap-y-2 xl:gap-y-3 ">
        <p className="xl:text-mainWhite text-xs xl:text-xl font-bold">
          دسترسی آسان
        </p>
        <div className="flex flex-col gap-y-1 xl:gap-y-3 text-[0.625rem] xl:text-sm font-normal mr-1.5 ">
          <p className=" ">پرسش های متداول</p>
          <p>قوانین ترخینه</p>
          <p>حریم خصوصی</p>
          <div className="flex items-center gap-x-1.5 xl:gap-x-2.5 mt-0.5">
            <img src="/Images/Vector1.svg" alt="" className="w-4  xl:w-6 " />
            <img src="/Images/Vector2.svg" alt="" className="w-4  xl:w-6 " />
            <img src="/Images/Footer icons.svg" alt="" className="w-4  xl:w-6 " />
          </div>
        </div>
      </div>
      <div className=" flex flex-col items-start gap-y-2 xl:gap-y-3 ">
        <p className="xl:text-mainWhite text-xs xl:text-xl font-bold">
          شعبه های ترخینه
        </p>
        <div className="flex flex-col gap-y-1 xl:gap-y-3 text-[0.625rem] xl:text-sm font-normal mr-1.5">
          <p className="">شعبه اکباتان</p>
          <p>شعبه چالوس</p>
          <p>شعبه اکباتان</p>
          <p>شعبه ونک</p>
        </div>
      </div>
      <div className="hidden xl:block">
        <SendMessage />
      </div>
    </div>
  );
}

export default Footer;
