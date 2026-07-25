// import "./App.css";
import { Route, Routes } from "react-router-dom";
import AppLayout from "./ui/AppLayout";
import MenuPage from "./pages/MenuPage";

import Home from "./pages/Home";
import Cart from "./pages/Cart";
import NoFooterLayout from "./ui/NoFooterLayout";
import { CartProvider } from "./context/CartContext";
import { Toaster } from "react-hot-toast";
import { FoodsProvider } from "./context/FoodsContext";
import Tamrini from "./pages/Tamrini";
import ContactUs from "./pages/ContactUs";
import AboutUs from "./pages/AboutUs";
import Franchise from "./pages/Franchise"
import FoodPage from "./pages/FoodPage";
import Search from "./pages/Search";

function App() {
  return (
    <FoodsProvider>
      <CartProvider>
        <Toaster />
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<MenuPage />} />

            <Route path="/contact-us" element={<ContactUs />} />
            <Route path="/about-us" element={<AboutUs />} />
            <Route path="/franchise" element={<Franchise />} />

            <Route path="/tamrini" element={<Tamrini />} />
          </Route>
          <Route element={<NoFooterLayout />}>
            <Route path="/cart" element={<Cart />} />

          </Route>
          <Route path="/menu/:category/:id" element={<FoodPage />} />
                    <Route path="/search" element={<Search />} />

        </Routes>
      </CartProvider>
    </FoodsProvider>
  );
}

export default App;
