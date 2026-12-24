import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {  changeSellRequestStatus,  deleteSellRequestPermanent,  fetchuserSellUrl,  } from "../../service/api";
import _ from "lodash";

export const getSellProduct = createAsyncThunk(
    "sellProduct/getAll",
    async (params, { rejectWithValue }) => {
        console.log("params", params)
        try {
            const response = await fetchuserSellUrl(params)
            console.log("response", response)
            return response.data.data
        } catch (error) {
            console.error("Error in getServices:", error);
            return rejectWithValue(err.response?.data || err.message)
        }
    }
)

export const deleteSellRequest = createAsyncThunk(
    'sellProduct/delete',
    async (id, { rejectWithValue }) => {
        try {
            const response = await deleteSellRequestPermanent(id);
            return response.data;
        } catch (err) {
            return rejectWithValue(err.response?.data || err.message);
        }
    }
);

// Approve or reject, used by both the sell and the private sell pages
export const updateSellRequestStatus = createAsyncThunk(
    'sellProduct/updateStatus',
    async (body, { rejectWithValue }) => {
        try {
            const response = await changeSellRequestStatus(body);
            return response.data;
        } catch (err) {
            return rejectWithValue(err.response?.data || err.message);
        }
    }
);


const sellProductSlice = createSlice({
    name: "sellProducts",
    initialState: {
        sellProductList: [],
        isLoading: false,
        actionLoader: false,
        error: null,
        totalPage: 0,
        current: 1,
        limit: 6,
        searchParams: ""
    },
    reducers: {
        setPagination: (state, action) => {
            state.current = action.payload;
        },
        setSearchParams: (state, action) => {
            state.searchParams = action.payload;
        },
        
    },
    extraReducers: (builder) => {
        builder

            //get
            .addCase(getSellProduct.pending, (state) => {
                state.isLoading = true;
                state.error = null
            })

            .addCase(getSellProduct.fulfilled, (state, action) => {
                state.isLoading = false;
                state.sellProductList = action.payload.data;
                state.totalPage = action.payload.totalPages;
            })
            .addCase(getSellProduct.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })


            // DELETE
            .addCase(deleteSellRequest.pending, (state) => {
                state.actionLoader = true;

            })
            .addCase(deleteSellRequest.fulfilled, (state, action) => {
                state.actionLoader = false;

            })
            .addCase(deleteSellRequest.rejected, (state, action) => {
                state.actionLoader = false;
                state.error = action.payload;
            });
    }
})

export const { setPagination, setSearchParams, setFilters } = sellProductSlice.actions;
export default sellProductSlice.reducer;
