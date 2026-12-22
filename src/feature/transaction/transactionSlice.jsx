import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { fetchPaymentHistory } from "../../service/api";
import _ from "lodash";

export const getTransactionHistory = createAsyncThunk(
  "transactions/getAll",
  async (params, { rejectWithValue }) => {
    try {
      const response = await fetchPaymentHistory(params);
      console.log("transactions", response);
      return response.data.data;
    } catch (error) {
      console.error("Error in transactions:", error);
      return rejectWithValue(err.response?.data || err.message);
    }
  },
);

const transactionSlice = createSlice({
  name: "transactions",
  initialState: {
    transactionList: [],
    isLoading: false,
    error: null,
    totalPage: 0,
    current: 1,
    limit: 10,
    searchData: "",
  },
  reducers: {
    setPagination: (state, action) => {
      state.current = action.payload;
    },
    setSearchParams: (state, action) => {
      state.searchData = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      //GET
      .addCase(getTransactionHistory.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })

      .addCase(getTransactionHistory.fulfilled, (state, action) => {
        state.isLoading = false;
        state.transactionList = action.payload.data;
        state.totalPage = action.payload.totalPages;
      })
      .addCase(getTransactionHistory.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export const { setPagination, setSearchParams } = transactionSlice.actions;
export default transactionSlice.reducer;
