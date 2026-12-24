import { configureStore } from "@reduxjs/toolkit";
import languageReducer from "./Reducer/languageSlice";

export const store = configureStore({
  reducer: {
    lang: languageReducer,
  },
});

export default store;

