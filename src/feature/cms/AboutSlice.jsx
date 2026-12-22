import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {   auctionById, CreateAbouts, CreateAuction, CreateLot, fetchAbouts, fetchAuction, lotById,removeProduct, toggleProduct, updateAbouts, updateAuction, updateAuctionStatus, updateProduct, } from "../../service/api";
import _ from "lodash";

export const getAbouts = createAsyncThunk(
    "about/getAll",
    async (params, { rejectWithValue }) => {
        console.log("params", params)
        try {
            const response = await fetchAbouts(params)
            console.log("response", response)
            return response.data.data
        } catch (error) {
            console.error("Error :", error);
            return rejectWithValue(err.response?.data || err.message)
        }
    }
)


export const addAbouts = createAsyncThunk(
    'about/add',
    async (formValue, { rejectWithValue }) => {
        try {
            const response = await CreateAbouts(formValue)
            if (response.status === 201) {
                console.log("add auction", response)
            }
        } catch (error) {
            return rejectWithValue(err.response || err.message);
        }
    }
)


export const editAboutus = createAsyncThunk(
    'about/edit',
    async (formValue, { rejectWithValue }) => {
        try {
            const response = await updateAbouts(formValue)
            if (response.status === 201) {
                console.log("edit auction", response)
            }
        } catch (error) {
            return rejectWithValue(err.response || err.message);
        }
    }
)


const aboutSlice = createSlice({
    name: "abouts",
    initialState: {
        aboutList: [],
        isLoading: false,
        actionLoader: false,
        error: null,
    },
    reducers: { },
    extraReducers: (builder) => {
        builder

            //get
            .addCase(getAbouts.pending, (state) => {
                state.isLoading = true;
                state.error = null
            })

            .addCase(getAbouts.fulfilled, (state, action) => {
                state.isLoading = false;
                console.log("payload", action)
                state.aboutList = action.payload;
                
            })
            .addCase(getAbouts.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })



            // POST
            .addCase(addAbouts.pending, (state, action) => {
                state.actionLoader = true;
            })
            .addCase(addAbouts.fulfilled, (state, action) => {
                state.actionLoader = false;
            })
            .addCase(addAbouts.rejected, (state, action) => {
                state.actionLoader = false;
                state.error = action.payload;
            })


             // PUT
            .addCase(editAboutus.pending, (state, action) => {
                state.actionLoader = true;
            })
            .addCase(editAboutus.fulfilled, (state, action) => {
                state.actionLoader = false;
            })
            .addCase(editAboutus.rejected, (state, action) => {
                state.actionLoader = false;
                state.error = action.payload;
            })

            
    }
})

export default aboutSlice.reducer;
