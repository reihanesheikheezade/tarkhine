import { useEffect, useRef, useState } from "react";
import useOutsideClick from "../../hooks/useOutsideClick";
import { useNavigate } from "react-router-dom";
import AccordionBranch from "../../ui/AccordionBranch";

export default function HamburgerMenu({ isOpen, setIsOpen }) {
  const [isShow, setIsShow] = useState(false);
  const navigate = useNavigate();
  const ref = useOutsideClick(() => {
    setIsOpen(false);
    setIsShow(false);
  });
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "auto";
    return () => (document.body.style.overflow = "auto");
  }, [isOpen]);

  const handleClick = (moveTo) => {
    navigate(moveTo);
    setIsOpen(false);
  };
  return (
    <div
      ref={ref}
      className={` md:hidden
        fixed top-0 right-0 z-40 bg-white w-2/4  max-h-screen
        transform transition-transform duration-500 ease-in-out 
        ${isOpen ? "translate-x-0" : "translate-x-full"}
      `}
    >
      {/* کانتینر اصلی */}
      <div className=" min-h-screen flex flex-col gap-y-1 ">
        {/* هدر ثابت */}
        <header className="relative w-full h-24 bg-mobileMenu shrink-0">
          <img
            src="/Images/mobile-menu/Logo.svg"
            alt=""
            className="absolute top-1/2 -translate-y-1/2 mr-4"
          />
          <button
            onClick={() => {
              setIsShow(false);
              setIsOpen(false);
            }}
          >
            <img
              src="/Images/mobile-menu/Close icon.svg"
              className=" absolute top-4 left-4"
            />
          </button>
        </header>

        {/* محتوای اسکرول‌دار */}
        <div className="flex-1 overflow-y-auto px-4 mb-10">
          <ul className="  text-[10px]  font-medium text-mainBlack">
            <li
              onClick={() => handleClick("/")}
              className="flex items-center gap-2 py-2.5 border-b border-neutralColor-400 "
            >
              <img src="/Images/mobile-menu/home.svg" className="w-3 h-3" />
              صفحه اصلی
            </li>

            <li
              onClick={() => handleClick("/menu")}
              className="flex items-center gap-2  py-2.5 border-b "
            >
              <img
                src="/Images/mobile-menu/menu-board.svg"
                className="w-3 h-3"
              />
              منو
            </li>

            <li className={` ${isShow ? "border-none " : "border-b "} `}>
              <div
                onClick={() => setIsShow((is) => !is)}
                className={`w-full flex items-center py-2.5  ${isShow ? "pb-3.5" : "pb-2.5"}`}
              >
                <img
                  src="/Images/mobile-menu/home-hashtag.svg"
                  className="w-3 h-3"
                />
                <span className=" text-right mr-2 flex-1">شعبه</span>
                <img
                  src="/Images/arrow-left.svg"
                  alt=""
                  className="-rotate-90"
                />
              </div>
              <AccordionBranch isShow={isShow} />
            </li>

            <li
              onClick={() => handleClick("/about-us")}
              className="flex items-center gap-2  py-2.5 border-b"
            >
              <img
                src="/Images/mobile-menu/profile-2user.svg"
                className="w-3 h-3"
              />
              درباره ما
            </li>

            <li
              onClick={() => handleClick("/contact-us")}
              className="flex items-center gap-2  py-2.5 border-b"
            >
              <img
                src="/Images/mobile-menu/call-calling.svg"
                className="w-3 h-3"
              />
              تماس با ما
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
