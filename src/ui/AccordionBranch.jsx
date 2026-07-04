import { useRef } from "react";

function AccordionBranch({isShow}) {
  const contentRef = useRef()
  return (
    <div
      ref={contentRef}
      style={{
        height: isShow ? contentRef.current?.scrollHeight + "px" : "0px",
      }}
      className=" overflow-hidden  transition-[height] duration-500  ease-[cubic-bezier(0.4,0,0.2,1)]"
    >
      <ul className=" space-y-2 font-medium text-mainBlack mt-1.5 ">
        <li className=" flex items-center gap-x-2.5 hover:bg-tint-100 hover:text-tint-700">
          <img
            src="/Images/mobile-menu/Image.jpg"
            alt=""
            className="w-1/3 object-cover "
          />

          <div className="flex flex-col gap-y-1 ">
            <p className="font-bold">اکباتان</p>
            <p>شهرک اکباتان، فاز ۳، مجتمع تجاری کوروش، طبقه سوم</p>
          </div>
        </li>
        <li className="  flex items-center gap-x-2.5 hover:bg-tint-100 hover:text-tint-700">
          <img
            src="/Images/mobile-menu/Image2.jpg"
            alt=""
            className="w-1/3 object-cover"
          />
          <div className="flex flex-col gap-y-1 ">
            <p className="font-bold"> چالوس</p>
            <p>
              چالوس، خیابان ۱۷ شهریور، بعد کوچه کوروش، جنب داروخانه دکتر میلانی
            </p>
          </div>
        </li>
        <li className="  flex items-center gap-x-2.5 hover:bg-tint-100 hover:text-tint-700">
          <img
            src="/Images/mobile-menu/Image3.jpg"
            alt=""
            className="w-1/3 object-cover"
          />
          <div className="flex flex-col gap-y-1 ">
            <p className="font-bold"> اقدسیه</p>
            <p>خیابان اقدسیه ، نرسیده به میدان خیام، پلاک ۸</p>
          </div>
        </li>
        <li className="  flex items-center gap-x-2.5 hover:bg-tint-100 hover:text-tint-700">
          <img
            src="/Images/mobile-menu/Image4.jpg"
            alt=""
            className="w-1/3 object-cover"
          />
          <div className="flex flex-col gap-y-1 ">
            <p className="font-bold"> ونک</p>
            <p>میدان ونک، خیابان فردوسی، نبش کوچه نیلوفر، پلاک ۲۶</p>
          </div>
        </li>
        
      </ul>
    </div>
  );
}

export default AccordionBranch;
