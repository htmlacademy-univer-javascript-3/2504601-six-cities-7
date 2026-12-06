import {createReducer} from '@reduxjs/toolkit';
import {AuthorizationStatus, OfferStatus} from '../const';
import {CITIES} from '../mocks/cities';
import {City, Offer, OfferPreview} from '../types/offer';
import {UserData} from '../types/user';
import {changeCity, dropOffer} from './action';
import {
  checkAuth, fetchNearbyOffers, fetchOffer, fetchOffers,
  fetchReviews, login, logout, postReview
} from './api-actions';
import {Review} from '../types/review.ts';

type InitialState = {
  city: City;
  offers: OfferPreview[];
  isOffersLoading: boolean;
  authorizationStatus: AuthorizationStatus;
  user: UserData | null;
  offer: Offer | null;
  offerStatus: OfferStatus;
  nearbyOffers: OfferPreview[];
  reviews: Review[];
};

const initialState: InitialState = {
  city: CITIES[0],
  offers: [],
  isOffersLoading: true,
  authorizationStatus: AuthorizationStatus.Unknown,
  user: null,
  offer: null,
  offerStatus: OfferStatus.Loading,
  nearbyOffers: [],
  reviews: [],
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
    })
    .addCase(checkAuth.fulfilled, (state, action) => {
      state.authorizationStatus = AuthorizationStatus.Auth;
      state.user = action.payload;
    })
    .addCase(checkAuth.rejected, (state) => {
      state.authorizationStatus = AuthorizationStatus.NoAuth;
      state.user = null;
    })
    .addCase(login.fulfilled, (state, action) => {
      state.authorizationStatus = AuthorizationStatus.Auth;
      state.user = action.payload;
    })
    .addCase(logout.fulfilled, (state) => {
      state.authorizationStatus = AuthorizationStatus.NoAuth;
      state.user = null;
    })
    .addCase(dropOffer, (state) => {
      state.offer = null;
      state.nearbyOffers = [];
      state.reviews = [];
      state.offerStatus = OfferStatus.Loading;
    })
    .addCase(fetchOffer.pending, (state) => {
      state.offerStatus = OfferStatus.Loading;
    })
    .addCase(fetchOffer.fulfilled, (state, action) => {
      state.offer = action.payload;
      state.offerStatus = OfferStatus.Ready;
    })
    .addCase(fetchOffer.rejected, (state) => {
      state.offer = null;
      state.offerStatus = OfferStatus.Failed;
    })
    .addCase(fetchNearbyOffers.fulfilled, (state, action) => {
      state.nearbyOffers = action.payload;
    })
    .addCase(fetchReviews.fulfilled, (state, action) => {
      state.reviews = action.payload;
    })
    .addCase(postReview.fulfilled, (state, action) => {
      state.reviews.push(action.payload);
    });
});
