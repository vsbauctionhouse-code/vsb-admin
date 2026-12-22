import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { fetchConsultation, fetchRestorations } from "../../service/api";
import _ from "lodash";

export const getRestorations = createAsyncThunk(
  "restoration/getAll",
  async (params, { rejectWithValue }) => {
    try {
      const response = await fetchRestorations(params);
      console.log("Restorations", response);
      return response.data.data;
    } catch (error) {
      console.error("Error in getServices:", error);
      return rejectWithValue(err.response?.data || err.message);
    }
  },
);

export const getConsultations = createAsyncThunk(
  "consultation/getAll",
  async (params, { rejectWithValue }) => {
    try {
      const response = await fetchConsultation(params);
      console.log("Consultation", response);
      return response.data.data;
    } catch (error) {
      console.error("Error in getServices:", error);
      return rejectWithValue(err.response?.data || err.message);
    }
  },
);

const consultationSlice = createSlice({
  name: "consultations",
  initialState: {
    consultations: [],
    restorations: [],
    isLoading: false,
    actionLoader: false,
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
      .addCase(getRestorations.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })

      .addCase(getRestorations.fulfilled, (state, action) => {
        state.isLoading = false;
        state.restorations = action.payload.data;
        state.totalPage = action.payload.totalPage;
      })
      .addCase(getRestorations.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      //GET
      .addCase(getConsultations.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })

      .addCase(getConsultations.fulfilled, (state, action) => {
        state.isLoading = false;
        state.consultations = action.payload.data;
        state.totalPage = action.payload.totalPage;
      })
      .addCase(getConsultations.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export const { setPagination, setSearchParams, setFilters } =
  consultationSlice.actions;
export default consultationSlice.reducer;
