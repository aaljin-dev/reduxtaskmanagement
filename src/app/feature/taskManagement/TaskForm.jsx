import React from "react";

const TaskForm = () => {
  return (
    <div>
      <h1>Task Management</h1>
      <div>
        <input type="text" className="border-2 " placeholder="task" />
        <br />
        <input type="text" className="border-2" placeholder="Description" />
        <br />
        <select name="" id="">
          <option value="To Do">To Do</option>
          <option value="Completed">Completed</option>
          <option value="Pending">Pending</option>
        </select>
      </div>
    </div>
  );
};

export default TaskForm;
