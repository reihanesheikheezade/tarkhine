import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import HamburgerMenu from "./HamburgerMenu";
import { useCart } from "../cart/useCart";

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="w-full">
      <div
        id="navbar"
        className=" flex items-center justify-center  bg-mainWhite  py-4 md:py-8 px-5 w-full h-16  md:h-[4.5rem]  overflow-hidden overflow-x-auto shadow-lg "
      >
        <nav className=" flex items-center justify-between w-full max-w-[76.5rem] ">
          {/* hamburger menu icon */}
          
            <button className="md:hidden " onClick={() => setIsOpen(true)}>
              <img
                src="/src/assets/menu.svg"
                alt=""
                className="w-6 h-6 md:w-8 md:h-8"
              />
            </button>
          

          {/* Logo */}
          <div className="w-[6.5rem]  md:w-[7.5rem] lg:w-36 h-auto">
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
      {/* <div className="max-w-[90rem] w-full h-16  md:h-[4.5rem] "></div> */}
    </div>
  );
}

export default Header;

function DesktopHeaderLink() {
  const navigate = useNavigate();
  return (
    <div className="hidden  md:block">
      <ul className="flex items-center gap-x-6 text-sm lg:text-base lg:gap-x-9 ">
        <li onClick={() => navigate("/")}>صفحه اصلی</li>
        <li onClick={() => navigate("/menu")}>منو</li>
        <li  onClick={() => navigate("/franchise")}>اعطای نمایندگی</li>
        <li onClick={() => navigate("/about-us")}>درباره ما</li>
        <li onClick={() => navigate("/contact-us")}>تماس با ما</li>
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
      <button onClick={()=> navigate("/search")} className=" w-6 h-6 md:w-8 md:h-8">
        <img src="/Images/Search.svg" alt="search" />
      </button>

      <button
        className="w-6 h-6 md:w-8 md:h-8 "
        onClick={() => navigate("/cart")}
      >
        {cartStyle ? (
          <ShopIcon srcImg="/Images/greenShop.svg"  />
        ) : (
          <ShopIcon srcImg="/Images/Shop.svg"  />
        )}
      </button>
      <button className=" w-6 h-6 md:w-8 md:h-8 ">
        <img src="/Images/User.svg" alt="user" />
      </button>
    </div>
  );
}

function ShopIcon({ srcImg }) {
 const {cart} =  useCart()
  const numberOfCartItem = cart?.reduce((acc , curr) =>(
  acc + Number(curr.quantity)
) ,0)
  return (
    <div className="relative">
      <img src={srcImg} alt="shop" />
      <span
        className={`w-6 h-6 bg-primary text-tint-100  border-2 border-tint-100    rounded-2xl flex items-center justify-center absolute -top-2 -right-2`}
      >
        {numberOfCartItem}
      </span>
    </div>
  );
}
