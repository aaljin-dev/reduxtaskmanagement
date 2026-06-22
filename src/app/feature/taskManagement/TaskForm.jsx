import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { onCreate } from "./taskSlice";
import React from "react";
import TaskList from "./TaskList";

const TaskForm = () => {
  const [all, setAll] = useState({
    title: "",
    description: "",
    status: "To Do",
  });

  const tasks = useSelector((state) => state.tasks.tasks);

  console.log(tasks);

  const dispatch = useDispatch();

  const onSubmit = () => {
    const newTask = {
      ...all,
      id: tasks.length ? tasks[tasks.length - 1].id + 1 : 1,
    };
    dispatch(onCreate(newTask));
    setAll({
      name: "",
      description: "",
      status: "To Do",
    });
  };

  const canCreate = Boolean(all.title && all.description && all.status);

  return (
    <div>
      <div>
        <div className=" flex justify-center w-full">
          <div className=" flex flex-col items-center  w-[80%] gap-4">
            <h1 className="text-3xl">Task Management</h1>
            <div className="w-full text-center ">
              <input
                type="text"
                name="title"
                value={all.title || ""}
                className="outline-none border border-black w-[50%] h-10 mb-5 rounded-2xl"
                placeholder="task"
                onChange={(e) =>
                  setAll({ ...all, [e.target.name]: e.target.value })
                }
              />
              <br />
              <input
                type="text"
                name="description"
                value={all.description || ""}
                className="outline-none border border-black w-[50%] h-20 mb-5 rounded-2xl"
                placeholder="Description"
                onChange={(e) =>
                  setAll({ ...all, [e.target.name]: e.target.value })
                }
              />
              <br />
              <select
                name="status"
                value={all.status}
                id=""
                className="mb-2 border-2 px-2 py-2 rounded-2xl"
                onChange={(e) =>
                  setAll({ ...all, [e.target.name]: e.target.value })
                }
              >
                <option value="To Do">To Do</option>
                <option value="Completed">Completed</option>
                <option value="Pending">Pending</option>
              </select>
              <br />
              <button
                disabled={!canCreate}
                className="mb-1 bg-blue-800 px-5 py-1 w-[20%] rounded-2xl text-white hover:bg-blue-400"
                onClick={onSubmit}
              >
                Create
              </button>
            </div>
          </div>
        </div>
      </div>
      <TaskList />
    </div>
  );
};

export default TaskForm;
