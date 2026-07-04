import Branch from "../ui/Branch";

const branches = [
  {
    srcImg: "/Images/branchs/Branch4.jpg",
    title: "شعبه اکباتان",
    addres: "آدرس: شهرک اکباتان، فاز ۳، مجتمع تجاری کوروش، طبقه سوم",
    phoneNumber: "شماره تماس: ۰۲۱-۵۴۸۹۱۲۵۰-۵۱",
    workTime: "ساعت کاری: همه‌روزه از ساعت۱۲ تا ۲۳بجز روزهای تعطیل",
  },
  {
    srcImg: "/Images/branchs/Branch3.jpg",

    title: "شعبه چالوس",
    addres: "چالوس، خیابان ۱۷ شهریور، بعد کوچه کوروش، جنب داروخانه دکتر میلانی",
    phoneNumber: "شماره تماس: ۰۲۱ - ۵۴۸۹۱۲۵۲-۵۳",
    workTime: "ساعت کاری: همه‌روزه از ساعت۱۲ تا ۲۳بجز روزهای تعطیل",
  },
  {
    srcImg: "/Images/branchs/Branch2.jpg",
    title: "شعبه اقدسیه",
    addres: "خیابان اقدسیه ، نرسیده به میدان خیام، پلاک ",
    phoneNumber: "شماره تماس: ۰۲۱ - ۵۴۸۹۱۲۵۴-۵۵",
    workTime: "ساعت کاری: همه‌روزه از ساعت۱۲ تا ۲۳بجز روزهای تعطیل",
  },
  {
    srcImg: "/Images/branchs/Branch1.jpg",
    title: "شعبه ونک",
    addres: "میدان ونک، خیابان فردوسی، نبش کوچه نیلوفر، پلاک ۲۶",
    phoneNumber: "شماره تماس: ۰۲۱ - ۵۴۸۹۱۲۵۶-۵۷",
    workTime: "ساعت کاری: همه‌روزه از ساعت۱۲ تا ۲۳بجز روزهای تعطیل",
  },
];

function ContactUs() {
  return (
    <div className=" max-w-screen-2xl mx-auto  ">
      <div className="relative w-full h-44 lg:h-[336px]  bg-[url('/Images/contact-us-Slider.jpg')] sm:bg-[url('/Images/contact-us-Slider-des.jpg')] bg-cover bg-center  bg-no-repeat">
        <p className="text-tint-100 md:text-xl lg:text-2xl font-bold absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 ">
          با ترخینه در تماس باشید.
        </p>
      </div>
      <div className="p-5 sm:pt-10 lg:pt-12 flex justify-center  ">
        <div className="w-full max-w-[76.5rem] flex flex-col gap-y-7 md:gap-y-6 ">
          {branches.map((item) => (
            <Branch item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default ContactUs;
