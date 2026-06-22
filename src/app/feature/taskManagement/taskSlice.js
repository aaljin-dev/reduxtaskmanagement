import { createSlice } from "@reduxjs/toolkit";
import { createAsyncThunk } from "@reduxjs/toolkit";

const initialState = {
  tasks: [],
  loading: false,
  error: null,
  status: "All",
  isFetched: false,
};

export const fetchTodo = createAsyncThunk("task/fetch", async () => {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/todos?_limit=5",
  );

  const data = await response.json();

  return data.map((task) => ({
    id: task.id,
    title: task.title,
    description: "",
    status: task.completed ? "Completed" : "To Do",
  }));
});

const taskSlice = createSlice({
  name: "task",
  initialState,
  reducers: {
    onCreate: (state, action) => {
      state.tasks.push(action.payload);
    },
    onEdit: (state, action) => {
      const { id, title, description, status } = action.payload;

      const task = state.tasks.find((task) => task.id === id);

      console.log("Found Task:", task);

      if (task) {
        task.title = title;
        task.description = description;
        task.status = status;
      }
    },
    onDelete: (state, action) => {
      const { id } = action.payload;
      state.tasks = state.tasks.filter((task) => task.id !== id);
      console.log("Delete");
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTodo.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTodo.fulfilled, (state, action) => {
        state.loading = false;
        state.tasks = action.payload;
        state.isFetched = true;
      })
      .addCase(fetchTodo.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default taskSlice.reducer;
export const { onCreate, onEdit, onDelete } = taskSlice.actions;
