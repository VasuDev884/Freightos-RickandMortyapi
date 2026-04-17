import axios from "axios";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const fetchCharacters = createAsyncThunk(
  "characters/fetch",
  async ({ page = 1, name = "", status = "" }, { rejectWithValue }) => {
    try {
      const res = await axios.get("https://rickandmortyapi.com/api/character", {
        params: {
          page,
          name,
          status,
        },
      });

      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.error || "Something went wrong"
      );
    }
  }
);