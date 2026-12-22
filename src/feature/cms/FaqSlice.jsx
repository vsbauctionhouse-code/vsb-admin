import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { CreateFaq,  deleteFaq,  fetchfaqs,  updateFaq, } from "../../service/api";
import _ from "lodash";

export const getFaqs = createAsyncThunk(
    "faq/getAll",
    async (params, { rejectWithValue }) => {
        console.log("params", params)
        try {
            const response = await fetchfaqs(params)
            console.log("response", response)
            return response.data.data
        } catch (error) {
            console.error("Error :", error);
            return rejectWithValue(err.response?.data || err.message)
        }
    }
)


export const addFaq = createAsyncThunk(
    'faq/add',
    async (formValue, { rejectWithValue }) => {
        try {
            const response = await CreateFaq(formValue)
            if (response.status === 201) {
                console.log("add terms", response)
            }
        } catch (error) {
            return rejectWithValue(err.response || err.message);
        }
    }
)


export const editFaq = createAsyncThunk(
    'faq/edit',
    async (formValue, { rejectWithValue }) => {
        try {
            const response = await updateFaq(formValue)
            if (response.status === 201) {
                console.log("edit terms", response)
            }
        } catch (error) {
            return rejectWithValue(err.response || err.message);
        }
    }
)


export const removeFaq = createAsyncThunk(
    'faq/delete',
    async (params, { rejectWithValue }) => {
        console.log("faq params",params)
        try {
            const response = await deleteFaq(params)
            if (response.status === 201) {
                console.log("delete faq", response)
            }
        } catch (error) {
            return rejectWithValue(err.response || err.message);
        }
    }
)

const faqSlice = createSlice({
    name: "faqs",
    initialState: {
        faqList: [],
        isLoading: false,
        actionLoader: false,
        error: null,
    },
    reducers: { },
    extraReducers: (builder) => {
        builder

            //get
            .addCase(getFaqs.pending, (state) => {
                state.isLoading = true;
                state.error = null
            })

            .addCase(getFaqs.fulfilled, (state, action) => {
                state.isLoading = false;
                console.log("payload", action)
                state.faqList = action.payload;
                
            })
            .addCase(getFaqs.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })



            // POST
            .addCase(addFaq.pending, (state, action) => {
                state.actionLoader = true;
            })
            .addCase(addFaq.fulfilled, (state, action) => {
                state.actionLoader = false;
            })
            .addCase(addFaq.rejected, (state, action) => {
                state.actionLoader = false;
                state.error = action.payload;
            })


             // PUT
            .addCase(editFaq.pending, (state, action) => {
                state.actionLoader = true;
            })
            .addCase(editFaq.fulfilled, (state, action) => {
                state.actionLoader = false;
            })
            .addCase(editFaq.rejected, (state, action) => {
                state.actionLoader = false;
                state.error = action.payload;
            })

             // DELETE
            .addCase(removeFaq.pending, (state, action) => {
                state.actionLoader = true;
            })
            .addCase(removeFaq.fulfilled, (state, action) => {
                state.actionLoader = false;
            })
            .addCase(removeFaq.rejected, (state, action) => {
                state.actionLoader = false;
                state.error = action.payload;
            })
            
    }
})

export default faqSlice.reducer;
