import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { CreateSeller, fetchSeller, removeSeller, updateSeller, } from "../../service/api";
import _ from "lodash";

export const getSeller = createAsyncThunk(
    "seller/getAll",
    async (params, { rejectWithValue }) => {
        console.log("params", params)
        try {
            const response = await fetchSeller(params)
            console.log("response", response)
            return response.data
        } catch (error) {
            console.error("Error in getServices:", error);
            return rejectWithValue(err.response?.data || err.message)
        }
    }
)

export const addSeller = createAsyncThunk(
    'seller/add',
    async (formValue, { rejectWithValue }) => {
        try {
            const response = await CreateSeller(formValue)
            if (response.status === 201) {
                console.log("add seller", response)
            }
        } catch (error) {
            return rejectWithValue(err.response || err.message);
        }
    }
)

export const editSeller = createAsyncThunk(
    "seller/edit",
    async (newData, { rejectWithValue }) => {
        try {
            const response = await updateSeller(newData)
            if (response.status === 201) {
                console.log("edit seller", response)
            }
        } catch (error) {
            return rejectWithValue(error.response.data || error.message)
        }
    }
)

export const deleteSeller = createAsyncThunk(
    'seller/delete',
    async (id, { rejectWithValue }) => {
        try {
            const response = await removeSeller(id);
            return response.data;
        } catch (err) {
            return rejectWithValue(err.response?.data || err.message);
        }
    }
);


const sellerSlice = createSlice({
    name: "sellers",
    initialState: {
        sellerList: [],
        isLoading: false,
        actionLoader: false,
        error: null,
        totalPage: 0,
        current: 1,
        limit: 6,
        searchData: ""
    },
    reducers: {

        setSearchParams: (state, action) => {
            state.searchData = action.payload;
        },

    },
    extraReducers: (builder) => {
        builder

            //get
            .addCase(getSeller.pending, (state) => {
                state.isLoading = true;
                state.error = null
            })

            .addCase(getSeller.fulfilled, (state, action) => {
                state.isLoading = false;
                console.log("payload", action.payload)
                state.sellerList = action.payload.data;
                state.totalPage = action.payload.totalPages;
            })
            .addCase(getSeller.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })


            // POST
            .addCase(addSeller.pending, (state, action) => {
                state.actionLoader = true;
            })
            .addCase(addSeller.fulfilled, (state, action) => {
                state.actionLoader = false;
            })
            .addCase(addSeller.rejected, (state, action) => {
                state.actionLoader = false;
                state.error = action.payload;
            })

            // PUT
            .addCase(editSeller.pending, (state, action) => {
                state.actionLoader = true;

            })
            .addCase(editSeller.fulfilled, (state, action) => {
                state.actionLoader = false;

            })
            .addCase(editSeller.rejected, (state, action) => {
                state.actionLoader = false;
                state.error = action.payload;
            })

            // DELETE
            .addCase(deleteSeller.pending, (state) => {
                state.actionLoader = true;

            })
            .addCase(deleteSeller.fulfilled, (state, action) => {
                state.actionLoader = false;

            })
            .addCase(deleteSeller.rejected, (state, action) => {
                state.actionLoader = false;
                state.error = action.payload;
            });
    }
})

export const {  setSearchParams } = sellerSlice.actions;
export default sellerSlice.reducer;
