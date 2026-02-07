import CountryTile from "./CountryTile.tsx";
import { useAppState } from "../Context/StateContext.tsx";

const Countries = () => {
  const { filteredCountries } = useAppState();

  return (
    <div className="rounded-app grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {filteredCountries &&
        filteredCountries.map((country) => <CountryTile country={country} />)}
      {/*<CountryTile />*/}
    </div>
  );
};

export default Countries;
