import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {   CreateProduct, fetchProduct, fetchProductList, productById, removeProduct, toggleProduct, updateProduct, } from "../../service/api";
import _ from "lodash";

export const getProduct = createAsyncThunk(
    "product/getAll",
    async (params, { rejectWithValue }) => {
        console.log("params", params)
        try {
            const response = await fetchProduct(params)
            console.log("response", response)
            return response.data.data
        } catch (error) {
            console.error("Error in getServices:", error);
            return rejectWithValue(err.response?.data || err.message)
        }
    }
)

export const getProductDropdown = createAsyncThunk(
    "product/getDropdown",
    async (params, { rejectWithValue }) => {
        console.log("params", params)
        try {
            const response = await fetchProductList(params)
            console.log("response", response)
            return response.data.data
        } catch (error) {
            console.error("Error in getServices:", error);
            return rejectWithValue(err.response?.data || err.message)
        }
    }
)

export const getProductById = createAsyncThunk(
    "product/productById",
    async (params, { rejectWithValue }) => {
        try {
            const response = await productById(params)
            return response.data.data

        } catch (error) {
            return rejectWithValue(err.response?.data || err.message)
        }
    }
)

export const toggleProductStatus = createAsyncThunk(
    "product/status",
    async (params, { rejectWithValue }) => {
        try {
            const response = await toggleProduct(params)
            console.log("response   toggle", response)
            return response.data

        } catch (error) {
            return rejectWithValue(err.response?.data || err.message)
        }
    }

)

export const addProduct = createAsyncThunk(
    'product/add',
    async (formValue, { rejectWithValue }) => {
        try {
            const response = await CreateProduct(formValue)
            if (response.status === 201) {
                console.log("add product", response)
            }
        } catch (error) {
            return rejectWithValue(err.response || err.message);
        }
    }
)

export const editProduct = createAsyncThunk(
    "product/edit",
    async (newData, { rejectWithValue }) => {
        try {
            const response = await updateProduct(newData)
            if (response.status === 201) {
                console.log("edit product", response)
            }
        } catch (error) {
            return rejectWithValue(error.response.data || error.message)
        }
    }
)

export const deleteProduct = createAsyncThunk(
    'product/delete',
    async (id, { rejectWithValue }) => {
        try {
            const response = await removeProduct(id);
            return response.data;
        } catch (err) {
            return rejectWithValue(err.response?.data || err.message);
        }
    }
);


const productSlice = createSlice({
    name: "products",
    initialState: {
        productList: [],
        productDropdown: [],
        productById: null,
        isLoading: false,
        actionLoader: false,
        error: null,
        totalPage: 0,
        current: 1,
        limit: 6,
        searchData: "",
        categoryId: "",
    },
    reducers: {
        setPagination: (state, action) => {
            state.current = action.payload;
            // state.limit = action.payload;
        },
        setSearchParams: (state, action) => {
            state.searchData = action.payload;
        },
        setCategoryFilters: (state, action) => {
            state.categoryId = action.payload;
        }
    },
    extraReducers: (builder) => {
        builder

            //get
            .addCase(getProduct.pending, (state) => {
                state.isLoading = true;
                state.error = null
            })

            .addCase(getProduct.fulfilled, (state, action) => {
                state.isLoading = false;
                console.log("payload", action)
                state.productList = action.payload.products;
                state.totalPage = action.payload.totalPages;
            })
            .addCase(getProduct.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })

            //GET DROPDOWN
            .addCase(getProductDropdown.pending, (state) => {
                state.isLoading = true;
                state.error = null
            })

            .addCase(getProductDropdown.fulfilled, (state, action) => {
                state.isLoading = false;
                state.productDropdown = action.payload.productList;
            })
            .addCase(getProductDropdown.rejected, (state, action) => {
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


            .addCase(getProductById.pending, (state) => {
                state.isLoading = true;
                state.error = null;
                state.particularService = null;
            })
            .addCase(getProductById.fulfilled, (state, action) => {
                state.isLoading = false;
                state.productById = action.payload;
            })
            .addCase(getProductById.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
                state.productById = null;
            })


            // POST
            .addCase(addProduct.pending, (state, action) => {
                state.actionLoader = true;
            })
            .addCase(addProduct.fulfilled, (state, action) => {
                state.actionLoader = false;
            })
            .addCase(addProduct.rejected, (state, action) => {
                state.actionLoader = false;
                state.error = action.payload;
            })

            // PUT
            .addCase(editProduct.pending, (state, action) => {
                state.actionLoader = true;

            })
            .addCase(editProduct.fulfilled, (state, action) => {
                state.actionLoader = false;

            })
            .addCase(editProduct.rejected, (state, action) => {
                state.actionLoader = false;
                state.error = action.payload;
            })

            // DELETE
            .addCase(deleteProduct.pending, (state) => {
                state.actionLoader = true;

            })
            .addCase(deleteProduct.fulfilled, (state, action) => {
                state.actionLoader = false;

            })
            .addCase(deleteProduct.rejected, (state, action) => {
                state.actionLoader = false;
                state.error = action.payload;
            });
    }
})

export const { setPagination, setSearchParams, setCategoryFilters } = productSlice.actions;
export default productSlice.reducer;
