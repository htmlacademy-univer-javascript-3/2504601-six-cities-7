import {createSlice} from '@reduxjs/toolkit';
import {NameSpace} from '../const';
import {OfferPreview} from '../types/offer';
import {fetchOffers} from './api-actions';

type DataProcess = {
  offers: OfferPreview[];
  isOffersLoading: boolean;
};

const initialState: DataProcess = {
  offers: [],
  isOffersLoading: true,
};

export const dataProcess = createSlice({
  name: NameSpace.Data,
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(fetchOffers.pending, (state) => {
        state.isOffersLoading = true;
      })
      .addCase(fetchOffers.fulfilled, (state, action) => {
        state.offers = action.payload;
        state.isOffersLoading = false;
      })
      .addCase(fetchOffers.rejected, (state) => {
        state.isOffersLoading = false;
      });
  },
});
