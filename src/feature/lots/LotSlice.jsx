import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { CreateLot, CreateProduct, deleteLotParmanent, fetchLotList, fetchLots, fetchProduct, lotById, productById, removeProduct, toggleLotStatus, toggleProduct, UpdateLot, updateProduct, } from "../../service/api";
import _ from "lodash";

export const getLots = createAsyncThunk(
    "lot/getAll",
    async (params, { rejectWithValue }) => {
        console.log("params", params)
        try {
            const response = await fetchLots(params)
            console.log("response", response)
            return response.data.data
        } catch (error) {
            console.error("Error :", error);
            return rejectWithValue(err.response?.data || err.message)
        }
    }
)

export const getLotList = createAsyncThunk(
    "lot/getList",
    async (params, { rejectWithValue }) => {
        console.log("params", params)
        try {
            const response = await fetchLotList(params)
            console.log("response", response)
            return response.data.data
        } catch (error) {
            console.error("Error :", error);
            return rejectWithValue(err.response?.data || err.message)
        }
    }
)

export const getLotById = createAsyncThunk(
    "lot/lotById",
    async (params, { rejectWithValue }) => {
        try {
            const response = await lotById(params)
            return response.data.data

        } catch (error) {
            return rejectWithValue(err.response?.data || err.message)
        }
    }
)


export const updateLotStatus = createAsyncThunk(
    "lot/status",
    async (params, { rejectWithValue }) => {
        try {
            const response = await toggleLotStatus(params)
            console.log("response   toggle", response)
            return response.data

        } catch (error) {
            return rejectWithValue(err.response?.data || err.message)
        }
    }

)



export const deletePermanentLot = createAsyncThunk(
    "lot/delete",
    async (params, { rejectWithValue }) => {
        try {
            const response = await deleteLotParmanent(params)
            console.log("response   toggle", response)
            return response.data

        } catch (error) {
            return rejectWithValue(err.response?.data || err.message)
        }
    }

)


export const addLot = createAsyncThunk(
    'lot/add',
    async (formValue, { rejectWithValue }) => {
        try {
            const response = await CreateLot(formValue)
            if (response.status === 201) {
                console.log("add lot", response)
            }
        } catch (error) {
            return rejectWithValue(err.response || err.message);
        }
    }
)

export const editLot = createAsyncThunk(
    "lot/edit",
    async (newData, { rejectWithValue }) => {
        try {
            const response = await UpdateLot(newData)
            if (response.status === 201) {
                console.log("edit lot", response)
            }
        } catch (error) {
            return rejectWithValue(error.response.data || error.message)
        }
    }
)



const lotSlice = createSlice({
    name: "lots",
    initialState: {
        lotList: [],
        allLot: [],
        lotById: "",
        isLoading: false,
        actionLoader: false,
        error: null,
        totalPage: 0,
        current: 1,
        limit: 6,
        searchData: ""
    },
    reducers: {
        setPagination: (state, action) => {
            state.current = action.payload;
        },
        setSearchParams: (state, action) => {
            state.searchData = action.payload;
        },

    },
    extraReducers: (builder) => {
        builder
            //get
            .addCase(getLots.pending, (state) => {
                state.isLoading = true;
                state.error = null
            })

            .addCase(getLots.fulfilled, (state, action) => {
                state.isLoading = false;
                state.lotList = action.payload.lots;
                state.totalPage = action.payload.totalPages;
            })
            .addCase(getLots.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })

            //GET ALL
            .addCase(getLotList.pending, (state) => {
                state.isLoading = true;
                state.error = null
            })

            .addCase(getLotList.fulfilled, (state, action) => {
                state.isLoading = false;
                state.allLot = action.payload.lotList;
            })
            .addCase(getLotList.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })

            //get product toggle
            .addCase(updateLotStatus.pending, (state) => {
                state.actionLoader = true;
                state.error = null
            })

            .addCase(updateLotStatus.fulfilled, (state, action) => {
                state.actionLoader = false;
            })
            .addCase(updateLotStatus.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })


            //DELETE
            .addCase(deletePermanentLot.pending, (state) => {
                state.actionLoader = true;
                state.error = null
            })

            .addCase(deletePermanentLot.fulfilled, (state, action) => {
                state.actionLoader = false;
            })
            .addCase(deletePermanentLot.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })


            // GET SERVICE BY ID
            .addCase(getLotById.pending, (state) => {
                state.isLoading = true;
                state.error = null;

            })
            .addCase(getLotById.fulfilled, (state, action) => {
                state.isLoading = false;
                state.lotById = action.payload;
            })
            .addCase(getLotById.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
                state.lotById = null;
            })


            // POST
            .addCase(addLot.pending, (state, action) => {
                state.actionLoader = true;
            })
            .addCase(addLot.fulfilled, (state, action) => {
                state.actionLoader = false;
            })
            .addCase(addLot.rejected, (state, action) => {
                state.actionLoader = false;
                state.error = action.payload;
            })

            // PUT
            .addCase(editLot.pending, (state, action) => {
                state.actionLoader = true;

            })
            .addCase(editLot.fulfilled, (state, action) => {
                state.actionLoader = false;

            })
            .addCase(editLot.rejected, (state, action) => {
                state.actionLoader = false;
                state.error = action.payload;
            })


    }
})

export const { setPagination, setSearchParams } = lotSlice.actions;
export default lotSlice.reducer;
