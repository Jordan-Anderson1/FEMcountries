import Header from "./Header.tsx";
import SearchBar from "./SearchBar.tsx";
import RegionFilter from "./RegionFilter.tsx";
import ResetFilters from "./ResetFilters.tsx";
import Countries from "./Countries.tsx";
import { useAppState } from "../Context/StateContext.tsx";

const Home = () => {
  const { lightMode } = useAppState();
  return (
    <div
      className={`min-h-screen ${lightMode === "light" ? `bg-gray-100` : `bg-dark-mode-bg`}`}
    >
      <Header />
      <div className="my-8 space-y-8 px-8 lg:flex lg:items-center lg:justify-between lg:space-y-0 lg:px-16">
        <div className="w-full lg:w-1/3">
          <SearchBar />
        </div>
        <div className="flex w-full justify-between lg:justify-end lg:gap-4">
          <div className="max-w-fit min-w-1/3 lg:w-1/3">
            <RegionFilter />
          </div>
          <div className="lg:w-1/4">
            <ResetFilters />
          </div>
        </div>
      </div>
      <div className="px-8 lg:px-16">
        <Countries />
      </div>
    </div>
  );
};

export default Home;
