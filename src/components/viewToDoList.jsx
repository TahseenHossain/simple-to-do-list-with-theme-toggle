import React, { useContext } from "react";
import { ThemeContext } from "../themes/themeContext";

export default function ViewToDoList({ tasks, deleteTasks }) {
  const theme = useContext(ThemeContext);
  const themeBox =
    theme === "light"
      ? "text-orange-500 border-orange-500 text-black"
      : "text-red-500 border-red-500 text-black";

  const themeButton = theme === "light" ? "bg-orange-500" : "bg-red-500";
  return (
    <div className={`flex flex-col justify-start items-start ${themeBox}`}>
      <h1 className='text-xl  md:text-2xl lg:text-2xl mt-5 text-black font-bold'>
        View To-Do List
      </h1>
      {tasks.length === 0 ? (
        <div className='w-[384px] md:w-[550px] lg:w-[550px] h-16 border-2 rounded-xl flex items-center px-3 text-3xl font-semibold'>
          No tasks yet!
        </div>
      ) : (
        <ul className='space-y-2'>
          {tasks.map((task, index) => (
            <li key={index} className='flex gap-4 flex-col md:flex-row'>
              <div className='w-[384px] md:w-[460px] lg:w-[460px] h-16 border-2  rounded-xl flex items-center px-3 text-3xl font-semibold'>
                {task}
              </div>
              <button
                onClick={() => deleteTasks(index)}
                className={`h-16 rounded-xl text-sm md:text-xl lg:text-xl font-semibold px-2 text-white ${themeButton}`}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
