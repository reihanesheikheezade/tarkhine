import { useEffect, useRef, useState } from "react";
import useOutsideClick from "../../hooks/useOutsideClick";
import { useNavigate } from "react-router-dom";
import AccordionBranch from "../../ui/AccordionBranch";

export default function HamburgerMenu({ isOpen, setIsOpen }) {
  const [isShow, setIsShow] = useState(false);
  const ref = useRef();
  const navigate = useNavigate();
  useOutsideClick(ref, () => {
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
              <img
                src="/Images/mobile-menu/home.svg"
                className="w-3 h-3"
              />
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

            <li onClick={() => handleClick("/about-us")}  className="flex items-center gap-2  py-2.5 border-b">
              <img
                src="/Images/mobile-menu/profile-2user.svg"
                className="w-3 h-3"
              />
              درباره ما
            </li>

            <li onClick={() => handleClick("/contact-us")} className="flex items-center gap-2  py-2.5 border-b">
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

// with headless

// import { Fragment, useState } from "react";
// import { Dialog, Transition } from "@headlessui/react";

// export default function HamburgerMenu({ isOpen, setIsOpen }) {

//   return (
//     <>
//       {/* Hamburger */}
//       <button
//         onClick={() => setIsOpen(true)}
//         className="p-2 text-xl"
//       >
//         ☰
//       </button>

//       <Transition appear show={isOpen} as={Fragment}>
//         <Dialog as="div" className="relative z-50" onClose={setIsOpen}>

//           {/* Overlay (اختیاری – می‌تونی حذفش کنی) */}
//           <Transition.Child
//             as={Fragment}
//             enter="transition-opacity duration-1000"
//             enterFrom="opacity-0"
//             enterTo="opacity-100"
//             leave="transition-opacity duration-1000"
//             leaveFrom="opacity-100"
//             leaveTo="opacity-0"
//           >
//             <div className="fixed inset-0 bg-black/30" />
//           </Transition.Child>

//           {/* Fullscreen panel */}
//           <div className="fixed inset-0 overflow-hidden">
//             <Transition.Child
//               as={Fragment}
//               enter="transform transition-transform duration-1000 ease-in-out"
//               enterFrom="-translate-x-full"
//               enterTo="translate-x-0"
//               leave="transform transition-transform duration-1000 ease-in-out"
//               leaveFrom="translate-x-0"
//               leaveTo="-translate-x-full"
//             >
//               <Dialog.Panel className="fixed inset-0 bg-white">

//                 {/* Header */}
//                 <div className="p-4 text-end">

//                   <button onClick={() => setIsOpen(false)}>
//                     ✕
//                   </button>
//                 </div>

//                 {/* Content (بعد از باز شدن کامل) */}
//                 <Transition
//                   show={isOpen}
//                   appear
//                   enter="transition-opacity duration-1000 delay-300"
//                   enterFrom="opacity-0"
//                   enterTo="opacity-100"
//                   leave="transition-opacity duration-1000"
//                   leaveFrom="opacity-100"
//                   leaveTo="opacity-0"
//                 >
//                   <nav className="flex flex-col p-4 h-full space-y-6 text-xl">
//                     <a href="#">Home</a>
//                     <a href="#">About</a>
//                     <a href="#">Contact</a>
//                   </nav>
//                 </Transition>

//               </Dialog.Panel>
//             </Transition.Child>
//           </div>

//         </Dialog>
//       </Transition>
//     </>
//   );
// }

// import { useState, useEffect } from "react"; ❤

// export default function HamburgerMenu({ isOpen, setIsOpen }) {

//   const [progress, setProgress] = useState(0);

//   // کنترل progress منو (0 = بسته، 1 = کامل باز)
//   useEffect(() => {
//     let animationFrame;
//     let start = null;
//     const duration = 500; // مدت زمان منو (ms)

//     const animate = (timestamp) => {
//       if (!start) start = timestamp;
//       const elapsed = timestamp - start;
//       const value = Math.min(elapsed / duration, 1);
//       setProgress(isOpen ? value : 1 - value);
//       if (elapsed < duration) {
//         animationFrame = requestAnimationFrame(animate);
//       }
//     };

//     animationFrame = requestAnimationFrame(animate);

//     return () => cancelAnimationFrame(animationFrame);
//   }, [isOpen]);

//   const items = ["Home", "About", "Services", "Contact"];

//   return (
//     <>
//       {/* Hamburger */}

//       {/* Fullscreen Menu */}
//       <div
//         className="fixed inset-0 z-40 bg-white"
//         style={{
//           transform: `translateX(${(-100 + progress * 100)}%)`,
//           transition: "transform 0ms", // حرکت با requestAnimationFrame
//         }}
//       >
//         {/* Close Button */}
//         <button
//           onClick={() => setIsOpen(false)}
//           className="p-4 text-2xl absolute top-4 right-4"
//         >
//           ✕
//         </button>

//         {/* UL تک‌ستونه */}
//         <div className="h-full w-full flex  items-center p-16 overflow-hidden">
//           <ul className="space-y-8 text-xl w-full ">
//             {items.map((item, index) => {
//               // stagger: آیتم‌ها با فاصله proportional به index ظاهر میشن
//               const threshold = 0.2 + index * 0.15; // مثلا اولین 0.2, دوم 0.35 ...
//               const visible = progress > threshold;

//               return (
//                 <li
//                   key={item}
//                   className={`transition-all duration-300 ease-out border-b border-b-black w-full`}
//                   style={{
//                     opacity: visible ? 1 : 0,
//                     transform: visible ? "translateX(0)" : "translateX(20px)",
//                   }}
//                 >
//                   {item}
//                 </li>
//               );
//             })}
//           </ul>
//         </div>
//       </div>
//     </>
//   );
// }
