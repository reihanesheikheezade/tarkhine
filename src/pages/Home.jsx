import SearchInput from "../ui/SearchInput";
import TypeFood from "../ui/TypeFood";
import AppSlider from "../features/Home-page/AppSlider";
import RestaurantBranches from "../features/Home-page/RestaurantBranches";
import RestaurantInfo from "../features/Home-page/RestaurantInfo";

function Home() {
  return (
    <div className="max-w-screen-2xl mx-auto ">
      <AppSlider />
      <section>
        <div className="mt-4 mb-6 sm:hidden px-5">
          <SearchInput />
        </div>
        <div className="flex flex-col items-center">
          <h1 className="text-base font-bold xl:text-2xl text-neutralColor-800 sm:mt-12">
            منوی رستوران
          </h1>
          <div className="flex items-center justify-center">
            <TypeFood />
          </div>
          <section className="w-full mt-10 xl:mt-14">
            <RestaurantInfo />
          </section>
          <section>
            <RestaurantBranches />
          </section>
        </div>
      </section>
    </div>
  );
}

export default Home;
