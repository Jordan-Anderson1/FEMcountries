import { IoMoonOutline } from "react-icons/io5";
import { useAppState } from "../Context/StateContext.tsx";
import { IoSunnyOutline } from "react-icons/io5";

const LightModeToggle = () => {
  const { lightMode, setLightMode } = useAppState();
  return lightMode === "light" ? (
    <div
      onClick={() => setLightMode("dark")}
      className="text-light-mode-text flex cursor-pointer items-center gap-4"
    >
      <IoMoonOutline />
      <h1>Dark Mode</h1>
    </div>
  ) : (
    <div
      onClick={() => setLightMode("light")}
      className="text-dark-mode-text flex cursor-pointer items-center gap-4"
    >
      <IoSunnyOutline />
      <h1>Light Mode</h1>
    </div>
  );
};

export default LightModeToggle;
