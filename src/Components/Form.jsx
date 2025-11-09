import React from "react";
import Card from "./Card";

const Form = ({Task, setTask}) => {

  const handleSubmit = (e) =>{
    e.preventDefault();

    const name = e.target.name.value.trim();
    const description = e.target.description.value.trim();
    if(!name || !description) return;

    const newTask = {
      id: Date.now(),
      name,
      description
    };
    setTask([...Task, newTask]);
    console.log(Task);
    // e.target.reset();
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col items-left gap-2  h-1/2">
      <h1 className="text-3xl font-bold mb-8 text-zinc-900">Task Manager</h1>
      <label className="text-sm font-semibold text-zinc-800" htmlFor="name">
        Enter your task:
      </label>
      <input
        className="px-2 w-94 bg-zinc-200 rounded-md py-4 outline-none text-sm "
        type="text"
        id="name"
        name="name"
        placeholder="Type here"
        // required
      />
      <textarea
        className="outline-none text-sm bg-zinc-200 rounded-md min-h-24 p-2"
        id="description"
        name="description"
        placeholder="Task description"
        // required
      />
      <button
        className="bg-violet-500 active:scale-99 active:bg-violet-600 text-white font-semibold py-2 rounded-md cursor-pointer"
        type="submit"
      >
        Add Task
      </button>
    </form>
  );
};

export default Form;
