import React, { useEffect, useState } from "react";
import AddToDoList from "./addToDoList";
import ViewToDoList from "./ViewToDoList";
import { ThemeContext } from "../themes/themeContext";
import ThemeToggle from "../themes/themeToggle";

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [theme, setTheme] = useState("light");

  const addTask = (task) => {
    setTasks([...tasks, task]);
  };

  const deleteTasks = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  useEffect(() => {
    alert(`Theme changed to ${theme === "light" ? "Light Mode" : "Dark Mode"}`);
  }, [theme]);

  return (
    <ThemeContext.Provider value={theme}>
      <div className={theme === "light" ? "bg-amber-50" : "bg-gray-300"}>
        <div className='flex justify-end items-start p-4'>
          <ThemeToggle toggleTheme={toggleTheme} />
        </div>
        <div className='py-12 mx-auto max-w-5xl flex flex-col justify-center items-center my-10 md:my-12 lg:my-16'>
          <h1
            className={
              theme === "light"
                ? "text-3xl md:text-5xl lg:text-7xl font-bold text-center text-orange-500"
                : "text-3xl md:text-5xl lg:text-7xl font-bold text-center text-red-500"
            }
          >
            To-Do List
          </h1>
          <AddToDoList addTask={addTask} />
          <ViewToDoList tasks={tasks} deleteTasks={deleteTasks} />
        </div>
      </div>
    </ThemeContext.Provider>
  );
}
