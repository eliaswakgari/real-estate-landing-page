import { createSlice } from '@reduxjs/toolkit';
import { listingsData } from './listingsData';

const initialState = {
  allListings: listingsData,
  filtered: listingsData,
  filters: {
    location: '',
    type: '',
    priceRange: 1000000,
  },
};

const listingsSlice = createSlice({
  name: 'listings',
  initialState,
  reducers: {
    setFilters(state, action) {
      state.filters = { ...state.filters, ...action.payload };
      state.filtered = state.allListings.filter((listing) => {
        const matchLocation = state.filters.location
          ? listing.location.toLowerCase().includes(state.filters.location.toLowerCase())
          : true;
        const matchType = state.filters.type ? listing.type === state.filters.type : true;
        const matchPrice = listing.price <= state.filters.priceRange;

        return matchLocation && matchType && matchPrice;
      });
    },
  },
});

export const { setFilters } = listingsSlice.actions;
export default listingsSlice.reducer;
