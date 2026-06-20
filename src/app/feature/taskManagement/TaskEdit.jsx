import React from "react";

const TaskEdit = () => {
  return (
    <div className="borderr flex  h-[100vh] items-center">
      <div className="w-full text-center borderr">
        <input
          type="text"
          name="title"
          className="outline-none border border-black w-[50%] h-10 mb-5 rounded-2xl"
          placeholder="Edit task"
        />
        <br />
        <input
          type="text"
          name="description"
          className="outline-none border border-black w-[50%] h-20 mb-5 rounded-2xl"
          placeholder="Edit Description"
        />
        <br />
        <select
          name="status"
          id=""
          className="mb-2 border-2 px-2 py-2 rounded-2xl"
        >
          <option value="To Do">To Do</option>
          <option value="Completed">Completed</option>
          <option value="Pending">Pending</option>
        </select>
        <br />
        <button className="mb-1 bg-blue-800 px-5 py-1 w-[20%] rounded-2xl text-white hover:bg-blue-400 mx-5">
          Create
        </button>
        <button className="mb-1 bg-amber-600 px-5 py-1 w-[20%] rounded-2xl text-white hover:bg-blue-400 mx-5">
          Cancel
        </button>
      </div>
    </div>
  );
};

export default TaskEdit;
