import { useState } from "react";

const sliders = [
  { id: 1, class: "bg-slider1", title: "یک ماجراجویی آشپزی برای تمام حواس" },
  { id: 2, class: "bg-slider2", title: "هر روز، یک تجربه مزه جدید" },
  { id: 3, class: "bg-slider3", title: "تجربه‌ای که فراموش نخواهید کرد" },
  { id: 4, class: "bg-slider4", title: "طعم بی‌نظیر طبیعت!" },
  { id: 5, class: "bg-slider5", title: "یک وعده غذایی ساده با هم" },
  { id: 6, class: "bg-slider6", title: "طعمی که به یاد خواهید آورد" },
];

function AppSlider() {
  const [sliderId, setSliderId] = useState(1);

  const handleRight = (id) => {
    if (id === 6) return;
    setSliderId(id + 1);
  };
  const handleLeft = (id) => {
    if (id === 1) return;
    setSliderId(id - 1);
  };

  return (
    <div className="">
      {sliders.map((slider) => (
        <div
          key={slider.id}
          className={`w-full h-44  xl:h-[21rem] bg-no-repeat bg-cover bg-center xl:bg-right-top relative   ${slider.class} ${slider.id === sliderId ? "" : "hidden"}`}>
          <button onClick={() => handleLeft(slider.id)}>
            <img
              src="/Images/arrow-left-white.svg"
              alt=""
              className="hidden xl:block text-mainWhite w-4 h-4 absolute top-1/2  left-6 -translate-y-1/2 "
            />
          </button>
          <button onClick={() => handleRight(slider.id)}>
            <img
              src="/Images/arrow-left-white.svg"
              alt=""
              className="hidden xl:block text-mainWhite w-4 h-4 absolute top-1/2 rotate-180 right-6 -translate-y-1/2 "
            />
          </button>
          <p className="text-[#E5F2E9] absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 text-nowrap text-base xl:text-[2.5rem] font-bold">{slider.title}</p>
          <div className="w-[5.125rem] h-5 xl:w-[9.625rem] xl:h-8    absolute bottom-0 left-1/2 -translate-x-1/2">
            <div className="w-full h-5 xl:h-8 bg-center bg-no-repeat bg-mobileElipseGroup xl:bg-desktopElipseGroup">
              <Elipse sliderId={sliderId} setSliderId={setSliderId} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default AppSlider;

function Elipse({ sliderId, setSliderId }) {
  return (
    <div
      dir="ltr"
      className="flex items-center gap-x-1 xl:gap-x-1.5 absolute bottom-1 xl:bottom-2.5 left-1/2  -translate-x-1/2 "
    >
      {sliders.map((item) => (
        <span
          key={item.id}
          onClick={() => setSliderId(item.id)}
          className={`w-1 h-1 xl:w-2 xl:h-2 rounded-full bg-neutralColor-500  ${
            item.id === Number(sliderId)
              ? "bg-primary !w-2 !h-2 xl:!w-3 xl:!h-3"
              : ""
          }`}
        ></span>
      ))}
    </div>
  );
}
