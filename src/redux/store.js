import { configureStore } from '@reduxjs/toolkit';
import stockDetails from './slice';

export const store = configureStore({
  reducer: {
    stockDetails,
  },
});
