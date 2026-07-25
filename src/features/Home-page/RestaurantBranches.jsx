import AnimatedSection from "../../ui/AnimatedSection";

const branches = [
  {
    title: "شعبه اکباتان",
    address: "شهرک اکباتان، فاز ۳، مجتمع تجاری کوروش، طبقه سوم",
    imgSrc: "/Images/ImageBranch1.svg",
  },
  {
    title: "شعبه چالوس",
    address:
      "چالوس، خیابان ۱۷ شهریور، بعد کوچه کوروش، جنب داروخانه دکتر میلانی",
    imgSrc: "/Images/ImageBranch2.svg",
  },
  {
    title: "شعبه اقدسیه",
    address: "خیابان اقدسیه ، نرسیده به میدان خیام، پلاک ۸",
    imgSrc: "/Images/ImageBranch3.svg",
  },
  {
    title: "شعبه ونک",
    address: "میدان ونک، خیابان فردوسی، نبش کوچه نیلوفر، پلاک ۲۶",
    imgSrc: "/Images/ImageBranch4.svg",
  },
];

function RestaurantBranches() {
  return (
    <div className=" w-full">
      <h1 className="text-base md:text-lg font-bold xl:text-2xl text-neutralColor-800 mt-6 xl:mt-12 text-center mb-7 xl:mb-10  ">
        ترخینه گردی
      </h1>
      <AnimatedSection mobileDirection="bottom" desktopDirection="bottom">
        <Branches />
      </AnimatedSection>
    </div>
  );
}

export default RestaurantBranches;


function Branches(){
  return(
    <div className="    grid grid-rows-1 grid-cols-1 md:grid-rows-2 md:grid-cols-2 lg:grid-rows-1  lg:grid-cols-4 gap-2  xl:gap-3 ">
        {branches.map((branch) => (
          <div
            key={branch.title}
            className="w-full h-[8rem] lg:h-full flex items-center lg:flex-col hover:shadow-lg transform hover:scale-105 hover:-translate-y-1 transition-all  ease-out duration-200  border border-primary rounded-md lg:rounded-lg overflow-hidden "
          >
            <div className=" w-2/5 lg:w-full h-full">
              <img
                src={branch.imgSrc}
                alt=""
                className=" w-full h-full object-cover "
              />
            </div>

            <div className="w-1/2 lg:w-full mx-auto  h-full flex flex-col items-center justify-center gap-y-1.5   lg:pt-5 lg:pb-7      lg:px-6    text-neutralColor-800  ">
              <span className="text-sm lg:text-md xl:text-lg  font-semibold  ">
                {branch.title}
              </span>
              <p className="text-xs font-medium lg:text-xs xl:text-sm text-center ">
                {branch.address}
              </p>
            </div>
          </div>
        ))}
      </div>
  )
}