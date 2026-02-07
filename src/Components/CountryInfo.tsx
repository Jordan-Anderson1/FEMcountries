import type { Country } from "../../types.ts";
import { useAppState } from "../Context/StateContext.tsx";
import { useNavigate } from "react-router-dom";

interface Props {
  country: Country;
}

const CountryInfo = ({ country }: Props) => {
  const { allCountries, lightMode } = useAppState();
  const navigate = useNavigate();

  return (
    <div className="space-y-8 font-semibold">
      <h1 className="my-8 text-4xl font-bold">{country.name}</h1>
      <div className="md:grid md:grid-cols-2">
        <div className={`space-y-3`}>
          <h1>
            Native Name:{" "}
            <span
              className={`${lightMode === "light" ? "text-slate-600" : "text-slate-300"} font-medium`}
            >
              {country.nativeName}
            </span>
          </h1>
          <h1>
            Population:{" "}
            <span
              className={`${lightMode === "light" ? "text-slate-600" : "text-slate-300"} font-medium`}
            >
              {country.population.toLocaleString()}
            </span>
          </h1>
          <h1>
            Region:{" "}
            <span
              className={`${lightMode === "light" ? "text-slate-600" : "text-slate-300"} font-medium`}
            >
              {country.region}
            </span>
          </h1>
          <h1>
            Sub Region:{" "}
            <span
              className={`${lightMode === "light" ? "text-slate-600" : "text-slate-300"} font-medium`}
            >
              {country.subRegion}
            </span>
          </h1>
          <h1>
            Capital:{" "}
            <span
              className={`${lightMode === "light" ? "text-slate-600" : "text-slate-300"} font-medium`}
            >
              {country.capital}
            </span>
          </h1>
        </div>
        <div className="space-y-3">
          <h1>
            Top Level Domain:{" "}
            <span
              className={`${lightMode === "light" ? "text-slate-600" : "text-slate-300"} font-medium`}
            >
              {country.topLevelDomain}
            </span>
          </h1>
          <h1>
            Currencies:{" "}
            <span
              className={`${lightMode === "light" ? "text-slate-600" : "text-slate-300"} font-medium`}
            >
              {country.currencies}
            </span>
          </h1>
          <h1>
            Languages:{" "}
            <span
              className={`${lightMode === "light" ? "text-slate-600" : "text-slate-300"} font-medium`}
            >
              {country.languages.join(", ")}
            </span>
          </h1>
        </div>
      </div>
      <div className="space-y-3">
        <h1 className="text-2xl font-semibold">Border Countries</h1>
        <div className="flex flex-wrap gap-4">
          {country.borders.map((b) => (
            <div
              onClick={() => navigate(`/details/${b}`)}
              key={b}
              className={`box-shadow rounded-app w-fit cursor-pointer p-2 ${lightMode === "light" ? "bg-light-mode-element text-light-mode-text hover hover:bg-dark-mode-element hover:text-dark-mode-text" : "bg-dark-mode-element text-dark-mode-text hover:bg-light-mode-bg hover:text-light-mode-text"}`}
            >
              <p className="font-medium">
                {allCountries.find((c) => c.alpha3Code === b)?.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CountryInfo;
