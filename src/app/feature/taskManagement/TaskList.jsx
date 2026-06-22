import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTodo } from "./taskSlice";
import { useNavigate } from "react-router-dom";
import { onDelete } from "./taskSlice";

const TaskList = () => {
  const [search, setSearch] = useState("All");

  const tasks = useSelector((state) => state.tasks.tasks);
  const loading = useSelector((state) => state.tasks.loading);
  const error = useSelector((state) => state.tasks.error);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  console.log(search);

  const isFetched = useSelector((state) => state.tasks.isFetched);

  useEffect(() => {
    if (!isFetched) {
      dispatch(fetchTodo());
    }
  }, [isFetched]);

  if (loading) {
    return <p>tasks loading...</p>;
  }
  if (error) {
    return <p>There are the error {error}</p>;
  }

  const filteredTask =
    search === "All" ? tasks : tasks.filter((item) => item.status === search);

  return (
    <div>
      <div>
        <div className="flex justify-around">
          <h1 className="text-2xl">TaskList</h1>
          <div>
            <select
              id=""
              className="mb-2 border-2 px-2 py-2 rounded-2xl"
              onChange={(e) => setSearch(e.target.value)}
            >
              <option value="All">All</option>
              <option value="To Do">To Do</option>
              <option value="Completed">Completed</option>
              <option value="Pending">Pending</option>
            </select>
          </div>
        </div>
        <ul className="border-2 w-full flex flex-col items-center ">
          {filteredTask.map((task) => (
            <li key={task.id} className="flex borderr justify-between  w-[80%]">
              <div>
                <h3>{task.title}</h3>
                <p>{task.description}</p>
                <p>{task.status}</p>
              </div>
              <div>
                <button
                  className="bg-blue-400 px-5 py-1"
                  onClick={() => navigate(`/edit/${task.id}`)}
                >
                  Edit
                </button>
                <button
                  className="bg-red-400 px-5 py-1"
                  onClick={() => dispatch(onDelete({ id: task.id }))}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default TaskList;
