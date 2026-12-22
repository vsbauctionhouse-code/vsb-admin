import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {  CreateCategory, fetchCategory, removeCategory, updateCategory, } from "../../service/api";
import _ from "lodash";

export const getCategory = createAsyncThunk(
    "category/getAll",
    async (params, { rejectWithValue }) => {
        console.log("params", params)
        try {
            const response = await fetchCategory(params)
            console.log("response", response)
            return response.data
        } catch (error) {
            console.error("Error in getServices:", error);
            return rejectWithValue(err.response?.data || err.message)
        }
    }
)

export const addCategory = createAsyncThunk(
    'category/add',
    async (formValue, { rejectWithValue }) => {
        try {
            const response = await CreateCategory(formValue)
            if (response.status === 201) {
                console.log("edit category", response)
            }
        } catch (error) {
            return rejectWithValue(err.response || err.message);
        }
    }
)

export const editCategory = createAsyncThunk(
    "category/edit",
    async (newData, { rejectWithValue }) => {
        try {
            const response = await updateCategory(newData)
            if (response.status === 201) {
                console.log("edit category", response)
            }
        } catch (error) {
            return rejectWithValue(error.response.data || error.message)
        }
    }
)

export const deleteCategory = createAsyncThunk(
    'category/delete',
    async (id, { rejectWithValue }) => {
        try {
            const response = await removeCategory(id);
            return response.data;
        } catch (err) {
            return rejectWithValue(err.response?.data || err.message);
        }
    }
);


const categorySlice = createSlice({
    name: "categories",
    initialState: {
        categoryList: [],
        allCategories: [],
        particularService: null,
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
            // state.limit = action.payload;
        },
        setSearchParams: (state, action) => {
            state.searchData = action.payload;
        },
       
    },
    extraReducers: (builder) => {
        builder

            //get
            .addCase(getCategory.pending, (state) => {
                state.isLoading = true;
                state.error = null
            })

            .addCase(getCategory.fulfilled, (state, action) => {
                state.isLoading = false;
                state.categoryList = action.payload.data;
                state.totalPage = action.payload.totalPages;
            })
            .addCase(getCategory.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })


            // POST
            .addCase(addCategory.pending, (state, action) => {
                state.actionLoader = true;
            })
            .addCase(addCategory.fulfilled, (state, action) => {
                state.actionLoader = false;
            })
            .addCase(addCategory.rejected, (state, action) => {
                state.actionLoader = false;
                state.error = action.payload;
            })

            // PUT
            .addCase(editCategory.pending, (state, action) => {
                state.actionLoader = true;

            })
            .addCase(editCategory.fulfilled, (state, action) => {
                state.actionLoader = false;

            })
            .addCase(editCategory.rejected, (state, action) => {
                state.actionLoader = false;
                state.error = action.payload;
            })

            // DELETE
            .addCase(deleteCategory.pending, (state) => {
                state.actionLoader = true;

            })
            .addCase(deleteCategory.fulfilled, (state, action) => {
                state.actionLoader = false;

            })
            .addCase(deleteCategory.rejected, (state, action) => {
                state.actionLoader = false;
                state.error = action.payload;
            });
    }
})

export const { setPagination, setSearchParams, setFilters } = categorySlice.actions;
export default categorySlice.reducer;
