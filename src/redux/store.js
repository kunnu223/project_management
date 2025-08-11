import { configureStore } from "@reduxjs/toolkit";
import { combineReducers } from "redux";
import authReducer from "./slices/authSlice";
import projectsReducer from "./slices/projectsSlice";
import resourcesReducer from "./slices/resourcesSlice";
import tasksReducer from "./slices/tasksSlice";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";

const rootReducer = combineReducers({
  auth: authReducer,
  projects: projectsReducer,
  resources: resourcesReducer,
  tasks: tasksReducer
});

const persistConfig = { key: "root", storage, whitelist: ["auth"] };

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefault) => getDefault()
});

export const persistor = persistStore(store);
