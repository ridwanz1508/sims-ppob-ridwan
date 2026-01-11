import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import userReducer from './slices/userSlice';
import balanceReducer from './slices/balanceSlice';
import serviceReducer from './slices/serviceSlice';
import historyReducer from './slices/historySlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    user: userReducer,
    balance: balanceReducer,
    service: serviceReducer,
    history: historyReducer, 
  },
});

export default store;