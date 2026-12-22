import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { editUserStatus, fetchUser, fetchUserById } from "../../service/api";
import _ from "lodash";

export const getUsers = createAsyncThunk(
  "user/getAll",
  async (params, { rejectWithValue }) => {
    console.log("params", params);
    try {
      const response = await fetchUser(params);
      console.log("response", response);
      return response.data.data;
    } catch (error) {
      console.error("Error in booking:", error);
      return rejectWithValue(err.response?.data || err.message);
    }
  },
);

export const getUserById = createAsyncThunk(
  "user/getById",
  async (params, { rejectWithValue }) => {
    console.log("params", params);
    try {
      const response = await fetchUserById(params);
      console.log("response", response);
      return response.data.data;
    } catch (error) {
      console.error("Error in user:", error);
      return rejectWithValue(err.response?.data || err.message);
    }
  },
);

export const editUserStatusToggle = createAsyncThunk(
  "user/status",
  async (params, { rejectWithValue }) => {
    console.log("params", params);
    try {
      const response = await editUserStatus(params);
      console.log("response", response);
    } catch (error) {
      console.error("Error:", error);
      return rejectWithValue(err.response?.data || err.message);
    }
  },
);

const customerSlice = createSlice({
  name: "users",
  initialState: {
    userList: [],
    userById: {},
    isLoading: false,
    actionLoader: false,
    error: null,
    totalPage: 0,
    current: 1,
    limit: 6,
    searchParams: "",
  },
  reducers: {
    setPagination: (state, action) => {
      state.current = action.payload;
      // state.limit = action.payload;
    },
    setSearchParams: (state, action) => {
      state.searchParams = action.payload;
    },
    // setFilters: (state, action) => {
    //     state.filters = action.payload;
    // }
  },
  extraReducers: (builder) => {
    builder
      //GET
      .addCase(getUsers.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })

      .addCase(getUsers.fulfilled, (state, action) => {
        state.isLoading = false;
        state.userList = action.payload.userList;
        state.totalPage = action.payload.totalPages;
      })
      .addCase(getUsers.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      //GET BY ID
      .addCase(getUserById.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })

      .addCase(getUserById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.userById = action.payload;
        state.totalPage = action.payload.totalPages;
      })
      .addCase(getUserById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      //PUT STATUS
      .addCase(editUserStatusToggle.pending, (state) => {
        state.actionLoader = true;
        state.error = null;
      })

      .addCase(editUserStatusToggle.fulfilled, (state, action) => {
        state.actionLoader = false;
      })
      .addCase(editUserStatusToggle.rejected, (state, action) => {
        state.actionLoader = false;
        state.error = action.payload;
      });
  },
});

export const { setPagination, setSearchParams, setFilters } =
  customerSlice.actions;
export default customerSlice.reducer;
