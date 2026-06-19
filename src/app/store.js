import { configureStore } from "@reduxjs/toolkit";
import taskSlice from "./feature/taskManagement/taskSlice";

export const store = configureStore({
  reducer: {
    tasks: taskSlice,
  },
});
