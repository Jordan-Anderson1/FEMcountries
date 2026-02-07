import { useAppState } from "../Context/StateContext.tsx";
import type { Country } from "../../types.ts";
import { useNavigate } from "react-router-dom";

interface Props {
  country: Country;
}

const CountryTile = ({ country }: Props) => {
  const { lightMode } = useAppState();
  const navigate = useNavigate();

  return (
    <div
      className={`rounded-app cursor-pointer ${lightMode === "light" ? "bg-light-mode-element text-light-mode-text" : "bg-dark-mode-element text-dark-mode-text"}`}
      onClick={() => navigate(`/details/${country.alpha3Code}`)}
    >
      <img src={country.flags.svg} alt="" className="flag" />
      <div className="space-y-6 px-6 py-12">
        <h1 className="text-xl font-bold">{country.name}</h1>
        <div className="space-y-2">
          <h1>
            <span className="font-semibold">Population:</span>{" "}
            <span
              className={` ${lightMode === "light" ? "text-slate-500" : "text-slate-300"}`}
            >
              {country.population.toLocaleString() ?? "-"}
            </span>
          </h1>
          <h1>
            <span className="font-semibold">Region:</span>{" "}
            <span
              className={` ${lightMode === "light" ? "text-slate-500" : "text-slate-300"}`}
            >
              {country.region ?? "-"}
            </span>
          </h1>
          <h1>
            <span className="font-semibold">Capital:</span>{" "}
            <span
              className={` ${lightMode === "light" ? "text-slate-500" : "text-slate-300"}`}
            >
              {country.capital ?? "-"}
            </span>
          </h1>
        </div>
      </div>
    </div>
  );
};

export default CountryTile;
