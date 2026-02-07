import { IoIosArrowRoundBack } from "react-icons/io";
import { useAppState } from "../Context/StateContext.tsx";
import { useNavigate } from "react-router-dom";

const BackButton = () => {
  const { lightMode } = useAppState();
  const navigate = useNavigate();
  return (
    <div
      onClick={() => {
        navigate(-1);
        window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
      }}
      className={`rounded-app box-shadow flex cursor-pointer items-center justify-evenly px-6 py-4 ${lightMode === "light" ? "bg-light-mode-element text-light-mode-text" : "bg-dark-mode-element text-dark-mode-text"}`}
    >
      <IoIosArrowRoundBack className="text-3xl" />
      <p>Back</p>
    </div>
  );
};

export default BackButton;
