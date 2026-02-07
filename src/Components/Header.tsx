import LightModeToggle from "./LightModeToggle.tsx";
import { useAppState } from "../Context/StateContext.tsx";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const { lightMode } = useAppState();
  const navigate = useNavigate();
  return (
    <div
      className={` ${lightMode === "light" ? `bg-light-mode-element text-light-mode-text` : `bg-dark-mode-element text-dark-mode-text`} box-shadow flex w-full items-center justify-between px-4 py-8`}
    >
      <h1 onClick={() => navigate("/")} className="cursor-pointer font-bold">
        Where in the world?
      </h1>
      <LightModeToggle />
    </div>
  );
};

export default Header;
