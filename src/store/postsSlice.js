import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  fetchPostsRequest,
  createPostRequest,
  updatePostRequest,
  deletePostRequest,
} from "@/lib/api";

export const fetchPosts = createAsyncThunk(
  "posts/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      return await fetchPostsRequest();
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const addPost = createAsyncThunk(
  "posts/add",
  async (data, { rejectWithValue }) => {
    try {
      const created = await createPostRequest(data);
      // jsonplaceholder always returns id 101 for new posts; make it unique.
      return { ...created, ...data, id: Date.now() };
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

// JSONPlaceholder only persists/accepts mutations for seeded posts (ids 1-100).
// Locally-created posts use timestamp ids, so we skip the network for those and
// treat the API as best-effort (the mock never truly persists anyway).
const isServerId = (id) => Number(id) > 0 && Number(id) <= 100;

export const editPost = createAsyncThunk(
  "posts/edit",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      if (isServerId(id)) {
        await updatePostRequest(id, data);
      }
      return { id, ...data };
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const removePost = createAsyncThunk(
  "posts/remove",
  async (id, { rejectWithValue }) => {
    try {
      if (isServerId(id)) {
        await deletePostRequest(id);
      }
      return id;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const postsSlice = createSlice({
  name: "posts",
  initialState: {
    items: [],
    status: "idle", // idle | loading | succeeded | failed
    error: null,
    mutating: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Failed to load posts.";
      })
      // add
      .addCase(addPost.pending, (state) => {
        state.mutating = true;
        state.error = null;
      })
      .addCase(addPost.fulfilled, (state, action) => {
        state.mutating = false;
        state.items.unshift(action.payload);
      })
      .addCase(addPost.rejected, (state, action) => {
        state.mutating = false;
        state.error = action.payload || "Failed to create post.";
      })
      // edit
      .addCase(editPost.pending, (state) => {
        state.mutating = true;
        state.error = null;
      })
      .addCase(editPost.fulfilled, (state, action) => {
        state.mutating = false;
        const index = state.items.findIndex((p) => p.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = { ...state.items[index], ...action.payload };
        }
      })
      .addCase(editPost.rejected, (state, action) => {
        state.mutating = false;
        state.error = action.payload || "Failed to update post.";
      })
      // remove
      .addCase(removePost.pending, (state) => {
        state.mutating = true;
        state.error = null;
      })
      .addCase(removePost.fulfilled, (state, action) => {
        state.mutating = false;
        state.items = state.items.filter((p) => p.id !== action.payload);
      })
      .addCase(removePost.rejected, (state, action) => {
        state.mutating = false;
        state.error = action.payload || "Failed to delete post.";
      });
  },
});

export const selectPosts = (state) => state.posts;
export const selectPostById = (id) => (state) =>
  state.posts.items.find((p) => String(p.id) === String(id));

export default postsSlice.reducer;
