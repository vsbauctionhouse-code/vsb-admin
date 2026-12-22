import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  deletePrivateSellRequest as deletePrivateSellRequestApi,
  fetchPrivateSellRequests,
} from "../../service/api";

export const getPrivateSellRequests = createAsyncThunk(
  "privateSellRequests/getAll",
  async (params, { rejectWithValue }) => {
    try {
      const response = await fetchPrivateSellRequests(params);
      const result = response.data?.data;

      if (Array.isArray(result)) {
        return {
          data: result,
          totalPages: response.data?.totalPages ?? 1,
        };
      }

      if (Array.isArray(result?.data)) {
        return {
          data: result.data,
          totalPages:
            result.totalPages ??
            result.pagination?.totalPages ??
            response.data?.pagination?.totalPages ??
            1,
        };
      }

      throw new Error("The private selling API returned an invalid response.");
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  },
);

export const removePrivateSellRequest = createAsyncThunk(
  "privateSellRequests/delete",
  async (id, { rejectWithValue }) => {
    try {
      const response = await deletePrivateSellRequestApi(id);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  },
);

const privateSellSlice = createSlice({
  name: "privateSellRequests",
  initialState: {
    list: [],
    isLoading: false,
    error: null,
    totalPage: 0,
    current: 1,
    limit: 6,
    searchParams: "",
  },
  reducers: {
    setPrivateSellPagination: (state, action) => {
      state.current = action.payload;
    },
    setPrivateSellSearchParams: (state, action) => {
      state.searchParams = action.payload;
      state.current = 1;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getPrivateSellRequests.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getPrivateSellRequests.fulfilled, (state, action) => {
        state.isLoading = false;
        state.list = action.payload.data;
        state.totalPage = action.payload.totalPages;
      })
      .addCase(getPrivateSellRequests.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      })
      .addCase(removePrivateSellRequest.pending, (state) => {
        state.error = null;
      })
      .addCase(removePrivateSellRequest.rejected, (state, action) => {
        state.error = action.payload || action.error.message;
      });
  },
});

export const { setPrivateSellPagination, setPrivateSellSearchParams } =
  privateSellSlice.actions;
export default privateSellSlice.reducer;
