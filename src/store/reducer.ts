import {createReducer} from '@reduxjs/toolkit';
import {CITIES} from '../mocks/cities';
import {City, Offer} from '../types/offer';
import {changeCity, fillOffers} from './action';

type InitialState = {
  city: City;
  offers: Offer[];
};

const initialState: InitialState = {
  city: CITIES[0], // Paris
  offers: [],
};

export const reducer = createReducer(initialState, (builder) => {
  builder
    .addCase(changeCity, (state, action) => {
      state.city = action.payload;
    })
    .addCase(fillOffers, (state, action) => {
      state.offers = action.payload;
    });
});
