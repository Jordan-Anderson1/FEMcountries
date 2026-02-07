import { useAppState } from "../Context/StateContext.tsx";

const ResetFilters = () => {
  const { lightMode, resetFilters } = useAppState();
  return (
    <div
      onClick={resetFilters}
      className={`box-shadow rounded-app flex cursor-pointer items-center justify-center px-8 py-4 ${lightMode === "light" ? "bg-light-mode-element text-light-mode-text" : "bg-dark-mode-element text-dark-mode-text"}`}
    >
      <h1>Reset </h1>
    </div>
  );
};

export default ResetFilters;
