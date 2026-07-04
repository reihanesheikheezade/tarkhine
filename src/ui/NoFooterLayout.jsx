import { Outlet } from "react-router-dom";
import Header from "../features/header/Header";

function NoFooterLayout() {
  return (
    <div className=" mx-auto w-full relative   ">
      <Header  />
      <Outlet />
    </div>
  );
}

export default NoFooterLayout;
