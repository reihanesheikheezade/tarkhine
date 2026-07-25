import SearchInput from "../ui/SearchInput";
import TypesFood from "../ui/TypesFood";
import AppSlider from "../features/Home-page/AppSlider";
import RestaurantBranches from "../features/Home-page/RestaurantBranches";
import RestaurantInfo from "../features/Home-page/RestaurantInfo";

function Home() {
  return (
    <div className="max-w-screen-2xl mx-auto ">
      <AppSlider />
      <section>
        {/* <div className="mt-4 mb-6 sm:hidden px-5">
          <SearchInput />
        </div> */}
        <div className="flex flex-col items-center mt-6">
          <h1 className="text-base font-bold xl:text-2xl text-neutralColor-800 sm:mt-12">
            منوی رستوران
          </h1>
          <div className="w-full flex items-center justify-center  px-14  xl:px-24">
            <TypesFood />
          </div>
          <section className="w-full mt-10 xl:mt-14 ">
            <RestaurantInfo />
          </section>
          <section className=" w-full px-14  xl:px-24 mt-10">
            <RestaurantBranches />
          </section>
        </div>
      </section>
    </div>
  );
}

export default Home;
