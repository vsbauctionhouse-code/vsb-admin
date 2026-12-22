import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { CreateSubCategory, fetchSubCategory, removeSubCategory, updateSubCategory, } from "../../service/api";
import _ from "lodash";

export const getSubCategory = createAsyncThunk(
    "sub-cat/getAll",
    async (params, { rejectWithValue }) => {
        console.log("params", params)
        try {
            const response = await fetchSubCategory(params)
            console.log("response", response)
            return response.data
        } catch (error) {
            console.error("Error in sub cat:", error);
            return rejectWithValue(err.response?.data || err.message)
        }
    }
)


export const addSubCategory = createAsyncThunk(
    'sub-cat/add',
    async (formValue, { rejectWithValue }) => {
        try {
            const response = await CreateSubCategory(formValue)
            if (response.status === 201) {
                console.log("edit sub category", response)
            }
        } catch (error) {
            return rejectWithValue(err.response || err.message);
        }
    }
)

export const editSubCategory = createAsyncThunk(
    "sub-cat/edit",
    async (newData, { rejectWithValue }) => {
        try {
            const response = await updateSubCategory(newData)
            if (response.status === 201) {
                console.log("edit sub category", response)
            }
        } catch (error) {
            return rejectWithValue(error.response.data || error.message)
        }
    }
)

export const deleteSubCategory = createAsyncThunk(
    'sub-cat/delete',
    async (id, { rejectWithValue }) => {
        try {
            const response = await removeSubCategory(id);
            return response.data;
        } catch (err) {
            return rejectWithValue(err.response?.data || err.message);
        }
    }
);


const categorySlice = createSlice({
    name: "SubCategories",
    initialState: {
        subCategoryList: [],
        isLoading: false,
        actionLoader: false,
        error: null,
        totalPage: 0,
        current: 1,
        limit: 10,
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
            .addCase(getSubCategory.pending, (state) => {
                state.isLoading = true;
                state.error = null
            })

            .addCase(getSubCategory.fulfilled, (state, action) => {
                state.isLoading = false;
                state.subCategoryList = action.payload.data;
                state.totalPage = action.payload.totalPages;
            })
            .addCase(getSubCategory.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })

            // POST
            .addCase(addSubCategory.pending, (state, action) => {
                state.actionLoader = true;
            })
            .addCase(addSubCategory.fulfilled, (state, action) => {
                state.actionLoader = false;
            })
            .addCase(addSubCategory.rejected, (state, action) => {
                state.actionLoader = false;
                state.error = action.payload;
            })

            // PUT
            .addCase(editSubCategory.pending, (state, action) => {
                state.actionLoader = true;

            })
            .addCase(editSubCategory.fulfilled, (state, action) => {
                state.actionLoader = false;

            })
            .addCase(editSubCategory.rejected, (state, action) => {
                state.actionLoader = false;
                state.error = action.payload;
            })

            // DELETE
            .addCase(deleteSubCategory.pending, (state) => {
                state.actionLoader = true;

            })
            .addCase(deleteSubCategory.fulfilled, (state, action) => {
                state.actionLoader = false;

            })
            .addCase(deleteSubCategory.rejected, (state, action) => {
                state.actionLoader = false;
                state.error = action.payload;
            });
    }
})

export const {  setSearchParams } = categorySlice.actions;
export default categorySlice.reducer;
