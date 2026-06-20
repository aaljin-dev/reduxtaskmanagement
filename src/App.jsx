import React from "react";
import TaskList from "./app/feature/taskManagement/TaskList";
import TaskForm from "./app/feature/taskManagement/TaskForm";
import TaskSearch from "./app/feature/taskManagement/TaskSearch";
import { Route, Routes } from "react-router-dom";
import TaskEdit from "./app/feature/taskManagement/TaskEdit";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<TaskForm />} />
      <Route path="/edit/:id" element={<TaskEdit />} />
    </Routes>
  );
};

export default App;
