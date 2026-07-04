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
    <div className="px-5">
      <h1 className="text-base font-bold xl:text-2xl text-neutralColor-800 mt-6 xl:mt-12 text-center mb-3 xl:mb-6  ">
        ترخینه گردی
      </h1>
      <div className="space-y-3 xl:space-y-0 xl:flex xl:items-stretch xl:gap-x-6 ">
        {branches.map((branch) => (
          <div key={branch.title} className="flex items-center xl:flex-col xl:w-72   border border-primary rounded xl:rounded-lg overflow-hidden ">
            <div className=" w-2/5 xl:w-[18rem] xl:h-[14.5rem] bg-red-50">
              <img
                src={branch.imgSrc}
                alt=""
                className=" w-full h-auto xl:w-full xl:h-full xl:object-cover "
              />
            </div>

            <div className="flex flex-col items-center w-1/2 xl:w-full mx-auto xl:px-6 xl:gap-y-2 xl:mb-4  ">
              <span className="text-sm xl:text-xl font-medium xl:font-semibold text-neutralColor-800 mb-1 xl:mt-2 xl:mb-1">
                {branch.title}
              </span>
              <p className="text-xs font-bold xl:text-sm text-neutralColor-700 text-center ">
                {branch.address}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RestaurantBranches;
