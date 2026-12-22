import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {   auctionById, CreateAbouts, CreateAuction, CreateLot, CreateTersm, fetchAbouts, fetchAuction, fetchTerms, lotById,removeProduct, toggleProduct, updateAbouts, updateAuction, updateAuctionStatus, updateProduct, updateTerms, } from "../../service/api";
import _ from "lodash";

export const getTerms = createAsyncThunk(
    "term/getAll",
    async (params, { rejectWithValue }) => {
        console.log("params", params)
        try {
            const response = await fetchTerms(params)
            console.log("response", response)
            return response.data.data
        } catch (error) {
            console.error("Error :", error);
            return rejectWithValue(err.response?.data || err.message)
        }
    }
)


export const addTerms = createAsyncThunk(
    'term/add',
    async (formValue, { rejectWithValue }) => {
        try {
            const response = await CreateTersm(formValue)
            if (response.status === 201) {
                console.log("add terms", response)
            }
        } catch (error) {
            return rejectWithValue(err.response || err.message);
        }
    }
)


export const editTerms = createAsyncThunk(
    'term/edit',
    async (formValue, { rejectWithValue }) => {
        try {
            const response = await updateTerms(formValue)
            if (response.status === 201) {
                console.log("edit terms", response)
            }
        } catch (error) {
            return rejectWithValue(err.response || err.message);
        }
    }
)


const termSlice = createSlice({
    name: "terms",
    initialState: {
        termList: [],
        isLoading: false,
        actionLoader: false,
        error: null,
    },
    reducers: { },
    extraReducers: (builder) => {
        builder

            //get
            .addCase(getTerms.pending, (state) => {
                state.isLoading = true;
                state.error = null
            })

            .addCase(getTerms.fulfilled, (state, action) => {
                state.isLoading = false;
                console.log("payload", action)
                state.termList = action.payload;
                
            })
            .addCase(getTerms.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })



            // POST
            .addCase(addTerms.pending, (state, action) => {
                state.actionLoader = true;
            })
            .addCase(addTerms.fulfilled, (state, action) => {
                state.actionLoader = false;
            })
            .addCase(addTerms.rejected, (state, action) => {
                state.actionLoader = false;
                state.error = action.payload;
            })


             // PUT
            .addCase(editTerms.pending, (state, action) => {
                state.actionLoader = true;
            })
            .addCase(editTerms.fulfilled, (state, action) => {
                state.actionLoader = false;
            })
            .addCase(editTerms.rejected, (state, action) => {
                state.actionLoader = false;
                state.error = action.payload;
            })

            
    }
})

export default termSlice.reducer;
