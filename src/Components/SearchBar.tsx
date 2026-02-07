import { IoSearchOutline } from "react-icons/io5";
import { useAppState } from "../Context/StateContext.tsx";

const SearchBar = () => {
  const { lightMode, searchQuery, setSearchQuery } = useAppState();
  return (
    <div
      className={`box-shadow rounded-app flex items-center gap-4 px-8 py-4 ${lightMode === "light" ? "bg-light-mode-element text-light-mode-text" : "bg-dark-mode-element text-dark-mode-text"}`}
    >
      <IoSearchOutline className="text-light-mode-input text-2xl font-bold" />
      <input
        value={searchQuery}
        type="text"
        placeholder="Search for a country..."
        className="w-full outline-0"
        onChange={(e) => setSearchQuery(e.target.value)}
      />
    </div>
  );
};

export default SearchBar;
