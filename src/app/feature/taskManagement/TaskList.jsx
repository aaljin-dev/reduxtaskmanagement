import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTodo } from "./taskSlice";

const TakeList = () => {
  const tasks = useSelector((state) => state.tasks.tasks);
  const loading = useSelector((state) => state.tasks.loading);
  const error = useSelector((state) => state.tasks.error);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchTodo());
  }, [dispatch]);

  if (loading) {
    return <p>tasks loading...</p>;
  }
  if (error) {
    return <p>There are the error {error}</p>;
  }

  return (
    <div className=" ">
      <div>
        <h2>Task Management</h2>
        <ul className="border-2">
          {tasks.map((task) => (
            <li key={task.id}>
              <div>
                <h3>{task.title}</h3>
                <p>{task.status}</p>
              </div>
              <div>
                <button className="bg-blue-400 px-5 py-1">Edit</button>
                <button className="bg-red-400 px-5 py-1">Delete</button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default TakeList;
