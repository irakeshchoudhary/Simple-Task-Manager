import React, { useState } from "react";
import Form from "./Components/Form";
import Card from "./Components/Card";

const App = () => {
  const [Task, setTask] = useState([]);

  const deleteHandler = (id) => {
    const filteredTasks = Task.filter((task) => task.id !== id);
    setTask(filteredTasks);
  };

  return (
    <div className="flex items-center justify-around min-h-screen w-screen bg-zinc-50 overflow-hidden">
      <Form Task={Task} setTask={setTask} />
      <Card Task={Task} deleteHandler={deleteHandler} />
    </div>
  );
};

export default App;
