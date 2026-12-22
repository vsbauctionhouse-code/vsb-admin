import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {   CreateBuyNow, CreateProduct, CreateSetting, deleteBuyNow, fetchBuyNow, fetchProduct, fetchProductList, fetchSetting, productById, removeProduct, toggleProduct, updateBuyNow, updateProduct, updateSetting, } from "../../service/api";
import _ from "lodash";

export const getSetting = createAsyncThunk(
    "setting/getAll",
    async (params, { rejectWithValue }) => {
        console.log("params", params)
        try {
            const response = await fetchSetting(params)
            console.log("response", response)
            return response.data.data
        } catch (error) {
            console.error("Error in setting:", error);
            return rejectWithValue(err.response?.data || err.message)
        }
    }
)

export const addSetting = createAsyncThunk(
    'setting/add',
    async (formValue, { rejectWithValue }) => {
        try {
            const response = await CreateSetting(formValue)
            if (response.status === 201) {
                console.log("add setting", response)
            }
        } catch (error) {
            return rejectWithValue(err.response || err.message);
        }
    }
)

export const editSetting = createAsyncThunk(
    "setting/edit",
    async (newData, { rejectWithValue }) => {
        try {
            const response = await updateSetting(newData)
            if (response.status === 201) {
                console.log("edit setting", response)
            }
        } catch (error) {
            return rejectWithValue(error.response.data || error.message)
        }
    }
)


const settingSlice = createSlice({
    name: "settings",
    initialState: {
        settingData: [],
        isLoading: false,
        actionLoader: false,
        error: null,
        totalPage: 0,
        current: 1,
        limit: 6,
        searchParams: ""
    },
    reducers: {},
    extraReducers: (builder) => {
        builder

            //get
            .addCase(getSetting.pending, (state) => {
                state.isLoading = true;
                state.error = null
            })

            .addCase(getSetting.fulfilled, (state, action) => {
                state.isLoading = false;
                state.settingData = action.payload;
                
            })
            .addCase(getSetting.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })

            // POST
            .addCase(addSetting.pending, (state, action) => {
                state.actionLoader = true;
            })
            .addCase(addSetting.fulfilled, (state, action) => {
                state.actionLoader = false;
            })
            .addCase(addSetting.rejected, (state, action) => {
                state.actionLoader = false;
                state.error = action.payload;
            })

            // PUT
            .addCase(editSetting.pending, (state, action) => {
                state.actionLoader = true;

            })
            .addCase(editSetting.fulfilled, (state, action) => {
                state.actionLoader = false;

            })
            .addCase(editSetting.rejected, (state, action) => {
                state.actionLoader = false;
                state.error = action.payload;
            })

    }
})

export default settingSlice.reducer;
