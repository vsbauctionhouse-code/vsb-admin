import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { emitSocketEvent } from "../../utils/socket/socketService";
import { fetchBidHistory, stopBid } from "../../service/api";

export const getBids = createAsyncThunk(
    "bid/getAll",
    async (params, { rejectWithValue }) => {
        console.log("params", params)
        try {
            const response = await emitSocketEvent("getAllBids", params);
            console.log("bid response", response)
            return response
        } catch (error) {
            return rejectWithValue(error);
        }
    }
);



export const getBidHistory = createAsyncThunk(
    "bid/getHistory",
    async (params, { rejectWithValue }) => {
        console.log("params", params)
        try {
            const response = await fetchBidHistory(params);
            console.log("bid history", response)
            return response.data.data;
        } catch (error) {
            return rejectWithValue(error);
        }
    }
);


export const stopBidAction = createAsyncThunk(
    "bid/status",
    async (body, { rejectWithValue }) => {
        try {
            const response = await stopBid(body);
            return response;
        } catch (error) {
            return rejectWithValue(error);
        }
    }
);


const bidSlice = createSlice({
    name: "bids",
    initialState: {
        bidList: [],
        bidHistoryList: [],
        isLoading: false,
        actionLoader: false,
        error: null,
        limit: 6,
        totalPage: 0,
        current: 1,
        searchData: ""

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
            .addCase(getBids.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(getBids.fulfilled, (state, action) => {
                state.isLoading = false;
                state.bidList = Array.isArray(action.payload)
                    ? action.payload
                    : [];
                state.searchParams = action.meta.arg;
            })
            .addCase(getBids.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })

            // HISTORY

            .addCase(getBidHistory.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(getBidHistory.fulfilled, (state, action) => {
                state.isLoading = false;
                state.bidList = action.payload.data;
                state.totalPage=action.payload.totalPages
            })
            .addCase(getBidHistory.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })

            //STOP BID
            .addCase(stopBidAction.pending, (state) => {
                state.actionLoader = true;
                state.error = null
            })

            .addCase(stopBidAction.fulfilled, (state, action) => {
                state.actionLoader = false;
            })
            .addCase(stopBidAction.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })
    },
});

export const { setPagination, setSearchParams } = bidSlice.actions;

export default bidSlice.reducer;