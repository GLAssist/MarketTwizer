import { createSlice } from '@reduxjs/toolkit';

const detailSlice = createSlice({
  name: 'stockDetails',
  initialState: {
    options: [],
    status: 'idle',
    error: null,
    selectedStock : null,
  },
  reducers: {
    setStockDetailsStatus(state, action) {
      state.status = action.payload;
    },

    setStockDetails(state, action) {
      state.options = action.payload;
      state.status = 'succeeded';
      state.error = null;
    },

    setStockDetailsError(state, action) {
      state.error = action.payload;
      state.status = 'failed';
    },
    setApiConfigurationError(state, action) {
        state.error = action.payload;
        state.status = 'Base Api is not set'
    },

    setSelectedStock(state, action) {
        state.selectedStock = action.payload;
    }
  },
});

export const {
  setStockDetails,
  setStockDetailsStatus,
  setStockDetailsError,
  setApiConfigurationError,
  setSelectedStock
} = detailSlice.actions;

export default detailSlice.reducer;
