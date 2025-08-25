// src/features/blog/blogSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// Define the initial state for the blog slice
const initialState = {
  posts: [],
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
};

// Create an asynchronous thunk to fetch blog posts from the API
export const fetchPosts = createAsyncThunk('blog/fetchPosts', async () => {
  try {
    const response = await axios.get('http://localhost:5000/api/posts');
    return response.data;
  } catch (err) {
    // Return a rejected promise with the error message
    return Promise.reject(err.message || 'Failed to fetch posts');
  }
});

// Create the blog slice using createSlice
const blogSlice = createSlice({
  name: 'blog',
  initialState,
  reducers: {
    // You can add other reducers here if needed (e.g., for adding/deleting posts)
  },
  // Handle the lifecycle of the fetchPosts thunk
  extraReducers(builder) {
    builder
      .addCase(fetchPosts.pending, (state, action) => {
        state.status = 'loading';
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        // Add the fetched posts to the state array
        state.posts = action.payload;
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export default blogSlice.reducer;
