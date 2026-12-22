import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {   auctionById, auctionDeleteParmanent, CreateAuction, CreateLot, fetchAuction, lotById,removeProduct, toggleProduct, updateAuction, updateAuctionStatus, updateProduct, } from "../../service/api";
import _ from "lodash";


export const getAuctions = createAsyncThunk(
    "auction/getAll",
    async (params, { rejectWithValue }) => {
        console.log("params", params)
        try {
            const response = await fetchAuction(params)
            console.log("response", response)
            return response.data.data
        } catch (error) {
            console.error("Error :", error);
            return rejectWithValue(error.response?.data || error.message)
        }
    }
)

export const getAuctionById = createAsyncThunk(
    "auction/lotById",
    async (params, { rejectWithValue }) => {
        try {
            const response = await auctionById(params)
            return response.data.data

        } catch (error) {
            return rejectWithValue(error.response?.data || error.message)
        }
    }
)

export const toggleProductStatus = createAsyncThunk(
    "auction/productStatus",
    async (params, { rejectWithValue }) => {
        try {
            const response = await toggleProduct(params)
            console.log("response   toggle", response)
            return response.data

        } catch (error) {
            return rejectWithValue(error.response?.data || error.message)
        }
    }

)

export const addAuction = createAsyncThunk(
    'auction/add',
    async (formValue, { rejectWithValue }) => {
        try {
            const response = await CreateAuction(formValue)
            if (response.status === 201) {
                console.log("add auction", response)
            }
        } catch (error) {
            return rejectWithValue(error.response || error.message);
        }
    }
)


export const editAuction = createAsyncThunk(
    'auction/edit',
    async (formValue, { rejectWithValue }) => {
        try {
            const response = await updateAuction(formValue)
            if (response.status === 201) {
                console.log("edit auction", response)
            }
        } catch (error) {
            return rejectWithValue(error.response || error.message);
        }
    }
)


export const toggleAuctionStatus = createAsyncThunk(
    'auction/status',
    async (id, { rejectWithValue }) => {
        try {
            const response = await updateAuctionStatus(id);
            return response.data;
        } catch (err) {
            return rejectWithValue(error.response?.data || error.message);
        }
    }
);

export const permanentDeleteAuction = createAsyncThunk(
    'auction/delete',
    async (id, { rejectWithValue }) => {
        try {
            const response = await auctionDeleteParmanent(id);
            return response.data;
        } catch (err) {
            return rejectWithValue(error.response?.data || error.message);
        }
    }
);

const auctionSlice = createSlice({
    name: "auctions",
    initialState: {
        auctionList: [],
        auctionById: "",
        isLoading: false,
        actionLoader: false,
        error: null,
        totalPage: 0,
        current: 1,
        limit: 6,
        searchData: "",
        status:"",
    },
    reducers: {
        setPagination: (state, action) => {
            state.current = action.payload;
            // state.limit = action.payload;
        },
        setSearchParams: (state, action) => {
            state.searchData = action.payload;
        },
        setStatusFilters: (state, action) => {
            state.status = action.payload;
        }
    },
    extraReducers: (builder) => {
        builder

            //get
            .addCase(getAuctions.pending, (state) => {
                state.isLoading = true;
                state.error = null
            })

            .addCase(getAuctions.fulfilled, (state, action) => {
                state.isLoading = false;
                console.log("payload", action)
                state.auctionList = action.payload.auctions;
                state.totalPage = action.payload.totalPages;
            })
            .addCase(getAuctions.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })


            //get product toggle
            .addCase(toggleProductStatus.pending, (state) => {
                state.actionLoader = true;
                state.error = null
            })

            .addCase(toggleProductStatus.fulfilled, (state, action) => {
                state.actionLoader = false;
                console.log("payload", action.payload)
            })
            .addCase(toggleProductStatus.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })

            // GET SERVICE BY ID


            .addCase(getAuctionById.pending, (state) => {
                state.isLoading = true;
                state.error = null;
                
            })
            .addCase(getAuctionById.fulfilled, (state, action) => {
                state.isLoading = false;
                state.auctionById = action.payload;
            })
            .addCase(getAuctionById.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
                state.lotById = null;
            })


            // POST
            .addCase(addAuction.pending, (state, action) => {
                state.actionLoader = true;
            })
            .addCase(addAuction.fulfilled, (state, action) => {
                state.actionLoader = false;
            })
            .addCase(addAuction.rejected, (state, action) => {
                state.actionLoader = false;
                state.error = action.payload;
            })


             // PUT
            .addCase(editAuction.pending, (state, action) => {
                state.actionLoader = true;
            })
            .addCase(editAuction.fulfilled, (state, action) => {
                state.actionLoader = false;
            })
            .addCase(editAuction.rejected, (state, action) => {
                state.actionLoader = false;
                state.error = action.payload;
            })

            

            // DELETE
            .addCase(permanentDeleteAuction.pending, (state) => {
                state.actionLoader = true;

            })
            .addCase(permanentDeleteAuction.fulfilled, (state, action) => {
                state.actionLoader = false;

            })
            .addCase(permanentDeleteAuction.rejected, (state, action) => {
                state.actionLoader = false;
                state.error = action.payload;
            })


            // PUT STATUS
            .addCase(toggleAuctionStatus.pending, (state) => {
                state.actionLoader = true;

            })
            .addCase(toggleAuctionStatus.fulfilled, (state, action) => {
                state.actionLoader = false;

            })
            .addCase(toggleAuctionStatus.rejected, (state, action) => {
                state.actionLoader = false;
                state.error = action.payload;
            });
    }
})

export const { setPagination, setSearchParams, setStatusFilters } = auctionSlice.actions;
export default auctionSlice.reducer;
