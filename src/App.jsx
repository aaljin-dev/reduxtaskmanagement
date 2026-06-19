import React from "react";
import TaskList from "./app/feature/taskManagement/TaskList";
import TaskForm from "./app/feature/taskManagement/TaskForm";
import TaskSearch from "./app/feature/taskManagement/TaskSearch";

const App = () => {
  return (
    <div>
      <TaskForm />
      <TaskList />
      <TaskSearch />
    </div>
  );
};

export default App;
