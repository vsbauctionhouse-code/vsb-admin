import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { CreatePrivacy, CreateTersm, fetchPrivacy, fetchTerms, updatePrivacy, updateTerms, } from "../../service/api";
import _ from "lodash";

export const getPrivacy = createAsyncThunk(
    "privacy/getAll",
    async (params, { rejectWithValue }) => {
        console.log("params", params)
        try {
            const response = await fetchPrivacy(params)
            console.log("response", response)
            return response.data.data
        } catch (error) {
            console.error("Error :", error);
            return rejectWithValue(err.response?.data || err.message)
        }
    }
)


export const addPrivacy = createAsyncThunk(
    'privacy/add',
    async (formValue, { rejectWithValue }) => {
        try {
            const response = await CreatePrivacy(formValue)
            if (response.status === 201) {
                console.log("add privacy", response)
            }
        } catch (error) {
            return rejectWithValue(err.response || err.message);
        }
    }
)


export const editPrivacy = createAsyncThunk(
    'privacy/edit',
    async (formValue, { rejectWithValue }) => {
        try {
            const response = await updatePrivacy(formValue)
            if (response.status === 201) {
                console.log("edit privacy", response)
            }
        } catch (error) {
            return rejectWithValue(err.response || err.message);
        }
    }
)


const privacySlice = createSlice({
    name: "privacies",
    initialState: {
        privacyList: [],
        isLoading: false,
        actionLoader: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder

            //get
            .addCase(getPrivacy.pending, (state) => {
                state.isLoading = true;
                state.error = null
            })

            .addCase(getPrivacy.fulfilled, (state, action) => {
                state.isLoading = false;
                state.privacyList = action.payload;

            })
            .addCase(getPrivacy.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })



            // POST
            .addCase(addPrivacy.pending, (state, action) => {
                state.actionLoader = true;
            })
            .addCase(addPrivacy.fulfilled, (state, action) => {
                state.actionLoader = false;
            })
            .addCase(addPrivacy.rejected, (state, action) => {
                state.actionLoader = false;
                state.error = action.payload;
            })


            // PUT
            .addCase(editPrivacy.pending, (state, action) => {
                state.actionLoader = true;
            })
            .addCase(editPrivacy.fulfilled, (state, action) => {
                state.actionLoader = false;
            })
            .addCase(editPrivacy.rejected, (state, action) => {
                state.actionLoader = false;
                state.error = action.payload;
            })
    }
})

export default privacySlice.reducer;
