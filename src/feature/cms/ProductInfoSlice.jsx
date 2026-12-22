import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {    CreateProductInfo, CreateTersm,  fetchProductInfo,  updateProductInfo,  updateTerms, } from "../../service/api";
import _ from "lodash";

export const getProductInfo = createAsyncThunk(
    "info/getAll",
    async (params, { rejectWithValue }) => {
        console.log("params", params)
        try {
            const response = await fetchProductInfo(params)
            console.log("response", response)
            return response.data.data
        } catch (error) {
            console.error("Error :", error);
            return rejectWithValue(err.response?.data || err.message)
        }
    }
)


export const addProductInfo = createAsyncThunk(
    'info/add',
    async (formValue, { rejectWithValue }) => {
        try {
            const response = await CreateProductInfo(formValue)
            if (response.status === 201) {
                console.log("add info", response)
            }
        } catch (error) {
            return rejectWithValue(err.response || err.message);
        }
    }
)


export const editProductInfo = createAsyncThunk(
    'info/edit',
    async (formValue, { rejectWithValue }) => {
        try {
            const response = await updateProductInfo(formValue)
            if (response.status === 201) {
                console.log("edit info", response)
            }
        } catch (error) {
            return rejectWithValue(err.response || err.message);
        }
    }
)


const productInfoSlice = createSlice({
    name: "ProInfo",
    initialState: {
        productInfo: [],
        isLoading: false,
        actionLoader: false,
        error: null,
    },
    reducers: { },
    extraReducers: (builder) => {
        builder

            //get
            .addCase(getProductInfo.pending, (state) => {
                state.isLoading = true;
                state.error = null
            })

            .addCase(getProductInfo.fulfilled, (state, action) => {
                state.isLoading = false;
                state.productInfo = action.payload;
                
            })
            .addCase(getProductInfo.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })



            // POST
            .addCase(addProductInfo.pending, (state, action) => {
                state.actionLoader = true;
            })
            .addCase(addProductInfo.fulfilled, (state, action) => {
                state.actionLoader = false;
            })
            .addCase(addProductInfo.rejected, (state, action) => {
                state.actionLoader = false;
                state.error = action.payload;
            })


             // PUT
            .addCase(editProductInfo.pending, (state, action) => {
                state.actionLoader = true;
            })
            .addCase(editProductInfo.fulfilled, (state, action) => {
                state.actionLoader = false;
            })
            .addCase(editProductInfo.rejected, (state, action) => {
                state.actionLoader = false;
                state.error = action.payload;
            })

            
    }
})

export default productInfoSlice.reducer;
