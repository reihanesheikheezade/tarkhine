import { Outlet } from "react-router-dom";
import Footer from "../features/footer/Footer"
import Header from "../features/header/Header"


// px-5

function AppLayout() {
  return (
    <div className=" mx-auto w-full relative  ">
      <Header  />
      <Outlet />
      <Footer  />
    </div>
  );
}

export default AppLayout;
