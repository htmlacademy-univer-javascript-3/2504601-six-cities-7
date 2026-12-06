import {createReducer} from '@reduxjs/toolkit';
import {CITIES} from '../mocks/cities';
import {City, OfferPreview} from '../types/offer';
import {changeCity} from './action';
import {fetchOffers} from './api-actions';

type InitialState = {
  city: City;
  offers: OfferPreview[];
  isOffersLoading: boolean;
};

const initialState: InitialState = {
  city: CITIES[0], // Paris
  offers: [],
  isOffersLoading: true,
};

export const reducer = createReducer(initialState, (builder) => {
  builder
    .addCase(changeCity, (state, action) => {
      state.city = action.payload;
    })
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
});
