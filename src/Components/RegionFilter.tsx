import { IoIosArrowDown } from "react-icons/io";
import { useAppState } from "../Context/StateContext.tsx";
import type { Region } from "../../types.ts";
import { useState } from "react";

const RegionFilter = () => {
  const { lightMode, setRegion, region } = useAppState();
  const [filterOpen, setFilterOpen] = useState<boolean>(false);

  const regions: Region[] = ["Africa", "Americas", "Asia", "Europe", "Oceania"];

  return (
    <div
      className={`rounded-app relative ${lightMode === "light" ? "bg-light-mode-element text-light-mode-text" : "bg-dark-mode-element text-dark-mode-text"}`}
    >
      <div
        onClick={() => setFilterOpen(!filterOpen)}
        className={`box-shadow rounded-app flex cursor-pointer items-center justify-between gap-6 px-8 py-4`}
      >
        <h1>{region ? region : `Filter by Region`}</h1>
        <IoIosArrowDown />
      </div>
      {filterOpen && (
        <div
          className={`rounded-app absolute mt-2 w-full shadow ${lightMode === "light" ? "bg-light-mode-element text-light-mode-text" : "bg-dark-mode-element text-dark-mode-text"}`}
        >
          {regions.map((region: Region, index: number) => (
            <p
              className={`cursor-pointer rounded px-8 py-2 ${lightMode === "light" ? "hover:bg-dark-mode-element hover:text-dark-mode-text" : "hover:bg-light-mode-bg hover:text-light-mode-text"}`}
              key={index}
              onClick={() => {
                setRegion(region);
                setFilterOpen(false);
              }}
            >
              {region}
            </p>
          ))}
        </div>
      )}
    </div>
  );
};

export default RegionFilter;
