import React, { useContext } from "react";
import { ThemeContext } from "./themeContext";

const ThemeToggle = ({ toggleTheme }) => {
  const theme = useContext(ThemeContext);
  const themeButton = theme === "light" ? "bg-orange-500" : "bg-red-500";

  return (
    <div className=''>
      <button
        onClick={toggleTheme}
        className={`text-2xl mb-4 ${themeButton} text-white px-4 py-2 rounded-full`}
      >
        Theme
      </button>
    </div>
  );
};
export default ThemeToggle;
