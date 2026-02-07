import { useParams } from "react-router";
import type { Country } from "../../types.ts";
import Header from "./Header.tsx";
import BackButton from "./BackButton.tsx";
import { useAppState } from "../Context/StateContext.tsx";
import CountryInfo from "./CountryInfo.tsx";
import { useEffect } from "react";

const CountryDetailsPage = () => {
  const { alphaCode } = useParams();
  const { lightMode, allCountries } = useAppState();

  const countryData = allCountries.find((c) => c.alpha3Code === alphaCode);

  const country: Country | undefined = countryData ? countryData : undefined;

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  });

  return (
    <div>
      <Header />
      <div
        className={`min-h-screen w-full space-y-8 p-8 md:p-16 ${lightMode === "light" ? `text-light-mode-text bg-gray-100` : `bg-dark-mode-bg text-dark-mode-text`}`}
      >
        <div className="w-1/4">
          <BackButton />
        </div>
        {country ? (
          <>
            <div className="space-y-8 md:grid md:grid-cols-2 md:gap-36">
              <img
                className="md:object-fit md:h-full md:w-full"
                src={country?.flags.svg}
                alt=""
              />
              <CountryInfo country={country} />
            </div>
          </>
        ) : (
          <>
            <h1>Country not found</h1>
          </>
        )}
      </div>
    </div>
  );
};

export default CountryDetailsPage;
