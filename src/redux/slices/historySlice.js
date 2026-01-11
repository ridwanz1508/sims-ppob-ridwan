import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

export const getHistory = createAsyncThunk(
  'history/getHistory',
  async ({ limit = 5, offset = 0 }, { rejectWithValue }) => {
    try {
      const response = await api.get(`/transaction/history?limit=${limit}&offset=${offset}`);
      return {
        records: response.data.data.records || [],
        limit,
        offset,
      };
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Gagal mengambil riwayat');
    }
  }
);

export const transaction = createAsyncThunk(
  'history/transaction',
  async (serviceCode, { rejectWithValue }) => {
    try {
      const response = await api.post('/transaction', { service_code: serviceCode });
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Transaksi gagal');
    }
  }
);

const historySlice = createSlice({
  name: 'history',
  initialState: {
    transactions: [],
    offset: 0,
    limit: 5,
    hasMore: true,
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
      .addCase(getHistory.pending, (state) => {
        state.loading = true;
      })
      .addCase(getHistory.fulfilled, (state, action) => {
        state.loading = false;
        const { records, limit, offset } = action.payload;

        if (offset === 0) {
          state.transactions = records;
        } else {
          state.transactions = [...state.transactions, ...records];
        }

        state.offset = offset;
        state.limit = limit;

        state.hasMore = records.length === limit;
      })
      .addCase(getHistory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(transaction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(transaction.fulfilled, (state) => {
        state.loading = false;
        state.successMessage = 'Transaksi berhasil!';
      })
      .addCase(transaction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearError, clearSuccess } = historySlice.actions;
export default historySlice.reducer;