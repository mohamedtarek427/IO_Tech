import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';

// Define the state interface
interface GlobalState {
  data: any;
  loading: boolean;
  error: string | null;
}

// Initial state
const initialState: GlobalState = {
  data: null,
  loading: false,
  error: null,
};

// Async thunk for fetching global data
export const fetchGlobalData = createAsyncThunk(
  'global/fetchGlobalData',
  async () => {
    const response = await axios.get('http://localhost:1337/api/global');
    return response.data;
  }
);

// Create the slice
const globalSlice = createSlice({
  name: 'global',
  initialState,
  reducers: {
    setGlobalData: (state, action: PayloadAction<any>) => {
      state.data = action.payload;
      state.loading = false;
      state.error = null;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
      state.loading = false;
    },
    clearGlobalData: (state) => {
      state.data = null;
      state.loading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchGlobalData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchGlobalData.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
        state.error = null;
      })
      .addCase(fetchGlobalData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch data';
      });
  },
});

// Export actions and reducer
export const { setGlobalData, setLoading, setError, clearGlobalData } = globalSlice.actions;
export default globalSlice.reducer;
