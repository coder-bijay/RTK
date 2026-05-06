import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { TUserSlice, UserData } from "./types";
import Axios from "@/utils/axiosInstance";
import { AxiosError } from "axios";

export const fetchUsers = createAsyncThunk<
  UserData[],
  void,
  { rejectValue: string }
>("users/fetchUsers", async (_, { rejectWithValue }) => {
  try {
    const response = await Axios.get(
      "https://jsonplaceholder.typicode.com/users",
    );

    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      return rejectWithValue(
        error.response?.data?.message || "Something went wrong",
      );
    }
    return rejectWithValue("Unexpected error occurred");
  }
});

const initialState: TUserSlice = {
  data: [],
  loading: false,
  error: null,
};

const getUsersSlice = createSlice({
  name: "getUsers",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to fetch users";
      });
  },
});

export default getUsersSlice.reducer;
