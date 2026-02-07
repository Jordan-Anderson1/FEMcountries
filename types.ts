export type LightMode = "light" | "dark";
export type Region =
  | "Africa"
  | "Americas"
  | "Asia"
  | "Europe"
  | "Oceania"
  | undefined;

export type Country = {
  name: string;
  population: number;
  region: string;
  capital: string | undefined;
  flags: {
    svg: string;
  };
  alpha3Code: string;
  nativeName: string;
  topLevelDomain: string;
  currencies: string;
  languages: string[];
  subRegion: string;
  borders: string[];
};
