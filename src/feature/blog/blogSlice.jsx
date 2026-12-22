import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  CreateBlog,
  CreateCategory,
  fetchBlogById,
  fetchBlogs,
  fetchCategory,
  removeCategory,
  updateBlog,
  updateCategory,
} from "../../service/api";
import _ from "lodash";

export const getBlogs = createAsyncThunk(
  "blog/getAll",
  async (params, { rejectWithValue }) => {
    try {
      const response = await fetchBlogs(params);
      console.log("blog", response);
      return response.data.data;
    } catch (error) {
      console.error("Error in getServices:", error);
      return rejectWithValue(err.response?.data || err.message);
    }
  },
);

export const getBlogById = createAsyncThunk(
  "blog/getById",
  async (params, { rejectWithValue }) => {
    try {
      const response = await fetchBlogById(params);
      console.log("blog by id", response);
      return response.data;
    } catch (error) {
      console.error("Error in getServices:", error);
      return rejectWithValue(err.response?.data || err.message);
    }
  },
);

export const addBLog = createAsyncThunk(
  "blog/add",
  async (formValue, { rejectWithValue }) => {
    try {
      const response = await CreateBlog(formValue);
      if (response.status === 201) {
        console.log("blog", response);
      }
    } catch (error) {
      return rejectWithValue(err.response || err.message);
    }
  },
);

export const editBlog = createAsyncThunk(
  "blog/edit",
  async (newData, { rejectWithValue }) => {
    try {
      const response = await updateBlog(newData);
      if (response.status === 201) {
        console.log("edit blog", response);
      }
    } catch (error) {
      return rejectWithValue(error.response.data || error.message);
    }
  },
);

// export const deleteBlog = createAsyncThunk(
//     'blog/delete',
//     async (id, { rejectWithValue }) => {
//         try {
//             const response = await removebl(id);
//             return response.data;
//         } catch (err) {
//             return rejectWithValue(err.response?.data || err.message);
//         }
//     }
// );

const blogSlice = createSlice({
  name: "blogs",
  initialState: {
    blogList: [],
    blogById: {},
    isLoading: false,
    actionLoader: false,
    error: null,
    totalPage: 0,
    current: 1,
    limit: 6,
    searchData: "",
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

      //GET
      .addCase(getBlogs.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })

      .addCase(getBlogs.fulfilled, (state, action) => {
        state.isLoading = false;
        state.blogList = action.payload.data;
        state.totalPage = action.payload.totalPage;
      })
      .addCase(getBlogs.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      //GET ID
      .addCase(getBlogById.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })

      .addCase(getBlogById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.blogById = action.payload.data;
      })
      .addCase(getBlogById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      // POST
      .addCase(addBLog.pending, (state, action) => {
        state.actionLoader = true;
      })
      .addCase(addBLog.fulfilled, (state, action) => {
        state.actionLoader = false;
      })
      .addCase(addBLog.rejected, (state, action) => {
        state.actionLoader = false;
        state.error = action.payload;
      })

      // PUT
      .addCase(editBlog.pending, (state, action) => {
        state.actionLoader = true;
      })
      .addCase(editBlog.fulfilled, (state, action) => {
        state.actionLoader = false;
      })
      .addCase(editBlog.rejected, (state, action) => {
        state.actionLoader = false;
        state.error = action.payload;
      });
  },
});

export const { setPagination, setSearchParams, setFilters } = blogSlice.actions;
export default blogSlice.reducer;
