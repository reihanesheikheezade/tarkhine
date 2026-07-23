import React from "react";
import { HiOutlineX } from "react-icons/hi";
import useOutsideClick from "../hooks/useOutsideClick";

function Modal({ children, onClose, title }) {
  const ref = useOutsideClick(onClose);
  return (
    <div className="w-full h-screen fixed top-0 left-0  z-50  backdrop-blur-sm bg-black/25  ">
      <div
        ref={ref}
        className=" w-full  xl:h-72 md:max-w-3xl  max-h-[calc(100vh-2rem)] max-w-[calc(100vw-3rem)] flex flex-col bg-white   overflow-hidden fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-secondary-0 rounded-lg  shadow-md
         transition-all duration-300 ease-out"
      >
        <div className="flex justify-between items-center  bg-neutral-200 px-4 py-3 text-black">
          <span className="text-center flex-1 font-medium text-sm md:text-lg">
            {title}
          </span>
          <button onClick={onClose}>
            <HiOutlineX className="w-5 h-5 " />
          </button>
        </div>
        <div className="h-full w-full bg-neutral-50  flex items-center px-5 py-4 xl:py-0 ">
          {children}
        </div>
      </div>
    </div>
  );
}

export default Modal;
