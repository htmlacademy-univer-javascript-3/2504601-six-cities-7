import {createSlice} from '@reduxjs/toolkit';
import {NameSpace, OfferStatus} from '../const';
import {Offer, OfferPreview} from '../types/offer';
import {Review} from '../types/review';
import {fetchNearbyOffers, fetchOffer, fetchReviews, postReview} from './api-actions';

type OfferProcess = {
  offer: Offer | null;
  offerStatus: OfferStatus;
  nearbyOffers: OfferPreview[];
  reviews: Review[];
};

const initialState: OfferProcess = {
  offer: null,
  offerStatus: OfferStatus.Loading,
  nearbyOffers: [],
  reviews: [],
};

export const offerProcess = createSlice({
  name: NameSpace.Offer,
  initialState,
  reducers: {
    dropOffer: (state) => {
      state.offer = null;
      state.nearbyOffers = [];
      state.reviews = [];
      state.offerStatus = OfferStatus.Loading;
    },
  },
  extraReducers(builder) {
    builder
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
  },
});

export const {dropOffer} = offerProcess.actions;
