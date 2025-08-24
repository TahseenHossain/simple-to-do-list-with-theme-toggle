import React, { useState, useContext } from "react";
import { ThemeContext } from "../themes/themeContext";

const AddToDoList = ({ addTask }) => {
  const [task, setTask] = useState("");
  const theme = useContext(ThemeContext);
  const themeBox =
    theme === "light"
      ? "text-orange-500 border-orange-500 text-black"
      : "text-red-500 border-red-500 text-black";

  const themeButton = theme === "light" ? "bg-orange-500" : "bg-red-500";

  const handleAdd = () => {
    if (task.trim() !== "") {
      addTask(task);
      setTask("");
    }
  };

  return (
    <div>
      <h1
        className={`text-xl  md:text-2xl lg:text-2xl mt-5 text-black font-bold `}
      >
        Add to To-Do List
      </h1>
      <div className='flex gap-4 flex-col md:flex-row'>
        <input
          type='text'
          value={task}
          onChange={(e) => setTask(e.target.value)}
          className={`w-sm md:w-md lg:w-md h-16 border-2 border-orange-500 rounded-xl flex items-center px-3 text-3xl font-semibold ${themeBox}`}
          placeholder='Enter a task...'
        />
        <button
          onClick={handleAdd}
          className={`h-16 rounded-xl text-sm md:text-xl lg:text-xl font-semibold px-2 text-white ${themeButton}`}
        >
          Add Task
        </button>
      </div>
    </div>
  );
};

export default AddToDoList;
