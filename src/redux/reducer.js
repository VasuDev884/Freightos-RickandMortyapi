import { createSlice } from "@reduxjs/toolkit";
import { fetchCharacters } from "./api";

const AllData = createSlice({
  name: "data",
  initialState: {
    characters: [],
    loading: false,
    error: null,
    page: 1,
    totalPages: 1,
  },
  reducers: {
    nextPage: (state) => {
      if (state.page < state.totalPages) {
        state.page += 1;
      }
    },
    prevPage: (state) => {
      if (state.page > 1) {
        state.page -= 1;
      }
    },
    setPage: (state, action) => {
      state.page = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCharacters.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCharacters.fulfilled, (state, action) => {
        state.loading = false;
        state.characters = action.payload.results || [];
        state.totalPages = action.payload.info?.pages || 1;
        state.error = null;
      })
      .addCase(fetchCharacters.rejected, (state, action) => {
        state.loading = false;
        state.characters = [];
        state.totalPages = 1;
        state.error = action.payload || action.error.message;
      });
  },
});

export const { nextPage, prevPage, setPage } = AllData.actions;
export default AllData.reducer;