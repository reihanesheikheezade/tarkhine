import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import HamburgerMenu from "./HamburgerMenu";

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="w-full">
      <div className=" flex items-center justify-center fixed top-0  left-1/2 -translate-x-1/2 z-10  bg-mainWhite py-4 md:py-8 px-5 w-full h-16 md:h-[6rem] xl:h-[7.2rem]   overflow-hidden overflow-x-auto shadow-lg ">
        <nav className=" flex items-center justify-between w-full max-w-[76.5rem] ">
          {/* hamburger menu icon */}
          <>
            <button className="md:hidden " onClick={() => setIsOpen(true)}>
              <img
                src="/src/assets/menu.svg"
                alt=""
                className="w-6 h-6 md:w-8 md:h-8"
              />
            </button>
            {/* <HambergerMenu open={open} setOpen={setOpen} /> */}
          </>

          {/* Logo */}
          <div className="w-[6.5rem] h-auto md:w-[9.5rem] ">
            <img
              src="/src/assets/logo/Logo.svg"
              alt="logo"
              className="object-cover "
            />
          </div>

          <DesktopHeaderLink />
          <HeaderIcons />
        </nav>
      </div>
      <HamburgerMenu isOpen={isOpen} setIsOpen={setIsOpen} />
      <div className="max-w-[90rem] w-full h-16 md:h-[6rem] xl:h-[7.2rem] "></div>
    </div>
  );
}

export default Header;

function DesktopHeaderLink() {
  const navigate = useNavigate()
  return (
    <div className="hidden md:block">
      <ul className="flex items-center gap-x-6  xl:text-lg ">
        <li onClick={()=> navigate("/")}>صفحه اصلی</li>
        <li onClick={()=> navigate("/menu")} >منو</li>
        <li>اعطای نمایندگی</li>
        <li onClick={()=> navigate("/about-us")}>درباره ما</li>
        <li onClick={()=> navigate("/contact-us")}>تماس با ما</li>
      </ul>
    </div>
  );
}

function HeaderIcons() {
  const [cartStyle, setCartStyle] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    if (pathname === "/cart") {
      setCartStyle(true);
    } else {
      setCartStyle(false);
    }
  }, [pathname]);

  return (
    <div className="flex items-center gap-x-1 md:gap-x-2">
      <button className="hidden md:block md:w-8 md:h-8 xl:w-10 xl:h-10">
        <img src="/Images/Search.svg" alt="search" />
      </button>

      <button
        className="w-6 h-6 md:w-8 md:h-8 xl:w-10 xl:h-10"
        onClick={() => navigate("/cart")}
      >
        {cartStyle ? (
          <img src="/Images/greenShop.svg" alt="shop" />
        ) : (
          <img src="/Images/Shop.svg" alt="shop" />
        )}
      </button>
      <button className=" w-6 h-6 md:w-8 md:h-8 xl:w-10 xl:h-10">
        <img src="/Images/User.svg" alt="user" />
      </button>
    </div>
  );
}
