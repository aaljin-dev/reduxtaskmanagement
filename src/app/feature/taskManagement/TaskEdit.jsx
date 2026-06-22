import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { onEdit } from "./taskSlice";
import { Navigate } from "react-router-dom";

const TaskEdit = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const tasks = useSelector((state) => state.tasks.tasks);
  const data = tasks.find((task) => task.id === Number(id));

  const dispatch = useDispatch();

  const [editTitle, setEditTitle] = useState(data?.title || "");
  const [editDescription, setEditDescription] = useState(
    data?.description || "",
  );
  const [editStatus, setEditStatus] = useState(data?.status || "");

  const handleEdit = () => {
    console.log({
      id: Number(id),
      title: editTitle,
      description: editDescription,
      status: editStatus,
    });
    dispatch(
      onEdit({
        id: Number(id),
        title: editTitle,
        description: editDescription,
        status: editStatus,
      }),
    );
    navigate("/");
  };

  console.log(data);

  console.log(editTitle);
  console.log(editDescription);

  return (
    <div className="borderr flex  h-[100vh] items-center">
      <div className="w-full text-center borderr">
        <input
          type="text"
          name="title"
          value={editTitle}
          onChange={(e) => setEditTitle(e.target.value)}
          className="outline-none border border-black w-[50%] h-10 mb-5 rounded-2xl"
          placeholder="Edit task"
        />
        <br />
        <input
          type="text"
          name="description"
          className="outline-none border border-black w-[50%] h-20 mb-5 rounded-2xl"
          placeholder="Edit Description"
          onChange={(e) => setEditDescription(e.target.value)}
          value={editDescription}
        />
        <br />
        <select
          name="status"
          id=""
          className="mb-2 border-2 px-2 py-2 rounded-2xl"
          value={editStatus}
          onChange={(e) => setEditStatus(e.target.value)}
        >
          <option value="To Do">To Do</option>
          <option value="Completed">Completed</option>
          <option value="Pending">Pending</option>
        </select>
        <br />
        <button
          className="mb-1 bg-blue-800 px-5 py-1 w-[20%] rounded-2xl text-white hover:bg-blue-400 mx-5"
          onClick={handleEdit}
        >
          Edit
        </button>
        <button className="mb-1 bg-amber-600 px-5 py-1 w-[20%] rounded-2xl text-white hover:bg-blue-400 mx-5">
          Cancel
        </button>
      </div>
    </div>
  );
};

export default TaskEdit;
