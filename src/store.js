import { configureStore } from "@reduxjs/toolkit";
import AllData from "./redux/reducer";

export const store = configureStore({
  reducer: {
    data: AllData,
  },
});