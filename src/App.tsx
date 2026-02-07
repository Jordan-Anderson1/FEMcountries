import Home from "./Components/Home.tsx";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import CountryDetailsPage from "./Components/CountryDetailsPage.tsx";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/details/:alphaCode" element={<CountryDetailsPage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
