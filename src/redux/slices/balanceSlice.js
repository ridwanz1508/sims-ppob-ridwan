import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

export const getBalance = createAsyncThunk(
  'balance/getBalance',
  async (_, { rejectWithValue }) => {
    try {
      console.log('Fetching balance...');
      const response = await api.get('/balance');
      console.log('Balance response:', response.data.data.balance);
      return response.data.data.balance;
    } catch (error) {
      console.error('Balance error:', error.response?.data || error.message);
      return rejectWithValue(error.response?.data?.message || 'Gagal mengambil saldo');
    } 
  } 
);

export const topUp = createAsyncThunk(
  'balance/topUp',
  async (amount, { rejectWithValue }) => {
    try {
      console.log('Processing top up:', amount);
      const response = await api.post('/topup', { top_up_amount: amount });
      console.log('Top up success:', response.data);
      return response.data.data;
    } catch (error) {
      console.error('Top up error:', error.response?.data || error.message);
      return rejectWithValue(error.response?.data?.message || 'Top up gagal');
    }
  }
);

const balanceSlice = createSlice({
  name: 'balance',
  initialState: {
    balance: 0,
    loading: false,
    error: null,
    successMessage: null,
  },
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearSuccess: (state) => {
      state.successMessage = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Get Balance
      .addCase(getBalance.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getBalance.fulfilled, (state, action) => {
        state.loading = false;
        state.balance = action.payload;
        state.error = null;
      })
      .addCase(getBalance.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Top Up
      .addCase(topUp.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(topUp.fulfilled, (state, action) => {
        state.loading = false;
        state.balance = action.payload.balance;
        state.successMessage = 'Top up berhasil!';
        state.error = null;
      })
      .addCase(topUp.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearError, clearSuccess } = balanceSlice.actions;
export default balanceSlice.reducer;