import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "@/lib/api";

export const fetchProjects = createAsyncThunk("projects/fetch", async () => {
  const res = await api.get("/projects?_embed=tasks");
  return res.data;
});

const projectSlice = createSlice({
  name: "projects",
  initialState: {
    list: [],
    loading: false,
    error: null,
  },
  reducers: {
    addProject(state, action) {
      state.list.push(action.payload);
    },
    updateProject(state, action) {
      const index = state.list.findIndex(p => p.id === action.payload.id);
      if (index >= 0) state.list[index] = action.payload;
    },
    deleteProject(state, action) {
      state.list = state.list.filter(p => p.id !== action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProjects.pending, (state) => { state.loading = true; })
      .addCase(fetchProjects.fulfilled, (state, action) => {
        state.list = action.payload;
        state.loading = false;
      })
      .addCase(fetchProjects.rejected, (state, action) => {
        state.error = action.error.message;
        state.loading = false;
      });
  }
});

export const { addProject, updateProject, deleteProject } = projectSlice.actions;
export default projectSlice.reducer;
