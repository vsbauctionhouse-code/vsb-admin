import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { CreateBuyNow, CreateProduct, deleteBuyNow, fetchBuyNow, fetchBuyNowBookById, fetchBuyNowBooking, fetchProduct, fetchProductList, productById, removeProduct, toggleProduct, updateBuyNow, updateProduct, } from "../../service/api";
import _ from "lodash";

export const getBuyBooking = createAsyncThunk(
    "buyBooking/getAll",
    async (params, { rejectWithValue }) => {
        console.log("params", params)
        try {
            const response = await fetchBuyNowBooking(params)
            console.log("response", response)
            return response.data.data
        } catch (error) {
            console.error("Error in booking:", error);
            return rejectWithValue(err.response?.data || err.message)
        }
    }
)

export const getBuyBookingById = createAsyncThunk(
    "buyBooking/getById",
    async (params, { rejectWithValue }) => {
        console.log("params", params)
        try {
            const response = await fetchBuyNowBookById(params)
            console.log("response", response)
            return response.data.data
        } catch (error) {
            console.error("Error in booking:", error);
            return rejectWithValue(err.response?.data || err.message)
        }
    }
)

const buyBookingSlice = createSlice({
    name: "buyBookings",
    initialState: {
        buyBookingList: [],
        buyBookingById: {},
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

            //GET
            .addCase(getBuyBooking.pending, (state) => {
                state.isLoading = true;
                state.error = null
            })

            .addCase(getBuyBooking.fulfilled, (state, action) => {
                state.isLoading = false;
                state.buyBookingList = action.payload.data;
                state.totalPage = action.payload.totalPages;
            })
            .addCase(getBuyBooking.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })


            //GET BY ID
            .addCase(getBuyBookingById.pending, (state) => {
                state.isLoading = true;
                state.error = null
            })

            .addCase(getBuyBookingById.fulfilled, (state, action) => {
                state.isLoading = false;
                state.buyBookingById = action.payload;
                state.totalPage = action.payload.totalPages;
            })
            .addCase(getBuyBookingById.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })

    }
})

export const { setPagination, setSearchParams } = buyBookingSlice.actions;
export default buyBookingSlice.reducer;
