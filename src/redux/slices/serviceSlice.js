import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

export const getServices = createAsyncThunk(
  'service/getServices',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/services');
      console.log('Services response:', response.data);
      return response.data.data;
    } catch (error) {
      console.error('Get services error:', error);
      return rejectWithValue(error.response?.data?.message || 'Gagal mengambil layanan');
    } 
  }
);

export const getBanners = createAsyncThunk(
  'service/getBanners',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/banner');
      console.log('Banners response:', response.data);
      return response.data.data;
    } catch (error) {
      console.error('Get banners error:', error);
      return rejectWithValue(error.response?.data?.message || 'Gagal mengambil banner');
    }
  }
);

const serviceSlice = createSlice({
  name: 'service',
  initialState: {
    services: [],
    banners: [],
    loading: false,
    error: null,
  },
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Get Services
      .addCase(getServices.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getServices.fulfilled, (state, action) => {
        state.loading = false;
        state.services = action.payload || [];
        state.error = null;
      })
      .addCase(getServices.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.services = [];
      })
      
      // Get Banners
      .addCase(getBanners.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getBanners.fulfilled, (state, action) => {
        state.loading = false;
        state.banners = action.payload || [];
        state.error = null;
      })
      .addCase(getBanners.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.banners = [];
      });
  },
});

export const { clearError } = serviceSlice.actions;
export default serviceSlice.reducer;