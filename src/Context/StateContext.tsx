import { createContext, useContext, useState, useMemo } from "react";

import * as React from "react";
import type { ReactNode } from "react";
import type { Country, LightMode, Region } from "../../types.ts";
import { data } from "../../data.ts";

type StateProviderProps = {
  children: ReactNode;
};

export type AppStateContextType = {
  lightMode: LightMode;
  setLightMode: React.Dispatch<React.SetStateAction<LightMode>>;
  searchQuery: string;
  setSearchQuery: React.Dispatch<React.SetStateAction<string>>;
  region: Region;
  setRegion: React.Dispatch<React.SetStateAction<Region>>;
  allCountries: Country[];
  setAllCountries: React.Dispatch<React.SetStateAction<Country[]>>;
  filteredCountries: Country[];
  resetFilters: () => void;
};

const StateContext = createContext<AppStateContextType | undefined>(undefined);

export const StateProvider = ({ children }: StateProviderProps) => {
  const [lightMode, setLightMode] = useState<LightMode>("light");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [region, setRegion] = useState<Region>(undefined);
  const [allCountries, setAllCountries] = React.useState<Country[]>(() =>
    data.map((c) => ({
      name: c.name,
      population: c.population,
      region: c.region,
      capital: c.capital,
      flags: {
        svg: c.flags.svg,
      },
      alpha3Code: c.alpha3Code,
      nativeName: c.nativeName ?? "-",
      topLevelDomain: c.topLevelDomain[0] ?? "-",
      currencies: c.currencies?.[0].code ?? "-",
      languages: c.languages?.map((i) => i.name ?? []),
      subRegion: c.subregion,
      borders: c.borders ?? [],
    })),
  );

  const filteredCountries = useMemo(() => {
    let result = allCountries;
    if (!region && !searchQuery) return allCountries;

    if (region) {
      result = allCountries.filter((c) => c.region === region);
    }

    // Add search filter later if needed
    if (searchQuery) {
      result = result.filter((c) =>
        c.name.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    }

    return result;
  }, [allCountries, region, searchQuery]);

  const resetFilters = () => {
    setRegion(undefined);
    setSearchQuery("");
  };

  return (
    <StateContext.Provider
      value={{
        lightMode,
        setLightMode,
        searchQuery,
        setSearchQuery,
        region,
        setRegion,
        allCountries,
        setAllCountries,
        filteredCountries,
        resetFilters,
      }}
    >
      {children}
    </StateContext.Provider>
  );
};

export const useAppState = () => {
  const context = useContext(StateContext);
  if (context === undefined) {
    throw new Error("useAppState must be used within a StateProvider");
  }
  return context;
};
