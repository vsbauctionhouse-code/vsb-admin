import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { fetchActionRevenue, fetchAuctionBids, fetchCountData, fetchLiveAuction, fetchRecentdata,  } from "../../service/api";
import _ from "lodash";

export const getCounters = createAsyncThunk(
    "dashboard/getCounter",
    async (params, { rejectWithValue }) => {
        try {
            const response = await fetchCountData(params)
            console.log("response", response)
            return response.data
        } catch (error) {
            console.error("Error in getServices:", error);
            return rejectWithValue(err.response?.data || err.message)
        }
    }
)



export const getRecentData = createAsyncThunk(
    "dashboard/getRecent",
    async (params, { rejectWithValue }) => {
        try {
            const response = await fetchRecentdata(params)
            console.log("response", response)
            return response.data
        } catch (error) {
            console.error("Error in recent:", error);
            return rejectWithValue(err.response?.data || err.message)
        }
    }
)



export const getLiveAuction = createAsyncThunk(
    "dashboard/getLive",
    async (params, { rejectWithValue }) => {
        try {
            const response = await fetchLiveAuction(params)
            console.log("response", response)
            return response.data
        } catch (error) {
            console.error("Error in live:", error);
            return rejectWithValue(err.response?.data || err.message)
        }
    }
)



export const getBids = createAsyncThunk(
    "dashboard/getBid",
    async (params, { rejectWithValue }) => {
        try {
            const response = await fetchAuctionBids(params)
            console.log("response", response)
            return response.data
        } catch (error) {
            console.error("Error in bid:", error);
            return rejectWithValue(err.response?.data || err.message)
        }
    }
)

export const getRevenue = createAsyncThunk(
    "dashboard/getRevenue",
    async (params, { rejectWithValue }) => {
        try {
            const response = await fetchActionRevenue(params)
            console.log("response", response)
            return response.data
        } catch (error) {
            console.error("Error in revenue:", error);
            return rejectWithValue(err.response?.data || err.message)
        }
    }
)




const dashboardSlice = createSlice({
    name: "dashboards",
    initialState: {
        counters: {},
        recents: [],
        liveAuctions: [],
        auctionBids: [],
        auctionRevenue: [],
        isLoading: false,
        error: null,
       
    },
    reducers: {},
    extraReducers: (builder) => {
        builder

            //GET COUNTER
            .addCase(getCounters.pending, (state) => {
                state.isLoading = true;
                state.error = null
            })
            .addCase(getCounters.fulfilled, (state, action) => {
                state.isLoading = false;
                state.counters = action.payload.data;
            })
            .addCase(getCounters.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })

            //GET RECENT
            .addCase(getRecentData.pending, (state) => {
                state.isLoading = true;
                state.error = null
            })
            .addCase(getRecentData.fulfilled, (state, action) => {
                state.isLoading = false;
                state.recents = action.payload.data;
            })
            .addCase(getRecentData.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })

            //GET ACTIONS
            .addCase(getLiveAuction.pending, (state) => {
                state.isLoading = true;
                state.error = null
            })
            .addCase(getLiveAuction.fulfilled, (state, action) => {
                state.isLoading = false;
                state.liveAuctions = action.payload.data;
            })
            .addCase(getLiveAuction.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })

            //GET 
            .addCase(getBids.pending, (state) => {
                state.isLoading = true;
                state.error = null
            })
            .addCase(getBids.fulfilled, (state, action) => {
                state.isLoading = false;
                state.auctionBids = action.payload.data;
            })
            .addCase(getBids.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })

            //GET
            .addCase(getRevenue.pending, (state) => {
                state.isLoading = true;
                state.error = null
            })
            .addCase(getRevenue.fulfilled, (state, action) => {
                state.isLoading = false;
                state.auctionRevenue = action.payload.data;
            })
            .addCase(getRevenue.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })

            
    }
})

export default dashboardSlice.reducer;
