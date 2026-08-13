import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import cargoReducer from './slices/cargoSlice';

const store = configureStore({
  reducer: {
    auth: authReducer,
    cargo: cargoReducer
  }
});

export default store;