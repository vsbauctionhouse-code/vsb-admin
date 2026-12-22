import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {   CreateBuyNow, CreateProduct, deleteBuyNow, fetchBuyNow, fetchProduct, fetchProductList, productById, removeProduct, toggleProduct, updateBuyNow, updateProduct, } from "../../service/api";
import _ from "lodash";

export const getBuyProduct = createAsyncThunk(
    "buyProduct/getAll",
    async (params, { rejectWithValue }) => {
        console.log("params", params)
        try {
            const response = await fetchBuyNow(params)
            console.log("response", response)
            return response.data.data
        } catch (error) {
            console.error("Error in getServices:", error);
            return rejectWithValue(err.response?.data || err.message)
        }
    }
)

export const addBuyProduct = createAsyncThunk(
    'buyProduct/add',
    async (formValue, { rejectWithValue }) => {
        try {
            const response = await CreateBuyNow(formValue)
            if (response.status === 201) {
                console.log("add buy now", response)
            }
        } catch (error) {
            return rejectWithValue(err.response || err.message);
        }
    }
)

export const editBuyProduct = createAsyncThunk(
    "buyProduct/edit",
    async (newData, { rejectWithValue }) => {
        try {
            const response = await updateBuyNow(newData)
            if (response.status === 201) {
                console.log("edit product", response)
            }
        } catch (error) {
            return rejectWithValue(error.response.data || error.message)
        }
    }
)

export const deleteBuyProduct = createAsyncThunk(
    'buyProduct/delete',
    async (id, { rejectWithValue }) => {
        try {
            const response = await deleteBuyNow(id);
            return response.data;
        } catch (err) {
            return rejectWithValue(err.response?.data || err.message);
        }
    }
);


const buyProductSlice = createSlice({
    name: "buyProducts",
    initialState: {
        buyProductList: [],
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

            //get
            .addCase(getBuyProduct.pending, (state) => {
                state.isLoading = true;
                state.error = null
            })

            .addCase(getBuyProduct.fulfilled, (state, action) => {
                state.isLoading = false;
                state.buyProductList = action.payload.data;
                state.totalPage = action.payload.pagination.totalPages;
            })
            .addCase(getBuyProduct.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })



            // POST
            .addCase(addBuyProduct.pending, (state, action) => {
                state.actionLoader = true;
            })
            .addCase(addBuyProduct.fulfilled, (state, action) => {
                state.actionLoader = false;
            })
            .addCase(addBuyProduct.rejected, (state, action) => {
                state.actionLoader = false;
                state.error = action.payload;
            })

            // PUT
            .addCase(editBuyProduct.pending, (state, action) => {
                state.actionLoader = true;

            })
            .addCase(editBuyProduct.fulfilled, (state, action) => {
                state.actionLoader = false;

            })
            .addCase(editBuyProduct.rejected, (state, action) => {
                state.actionLoader = false;
                state.error = action.payload;
            })

            // DELETE
            .addCase(deleteBuyProduct.pending, (state) => {
                state.actionLoader = true;

            })
            .addCase(deleteBuyProduct.fulfilled, (state, action) => {
                state.actionLoader = false;

            })
            .addCase(deleteBuyProduct.rejected, (state, action) => {
                state.actionLoader = false;
                state.error = action.payload;
            });
    }
})

export const { setPagination, setSearchParams, setFilters } = buyProductSlice.actions;
export default buyProductSlice.reducer;
