import {createSlice} from '@reduxjs/toolkit';
import {NameSpace, OfferStatus} from '../../const.ts';
import {Offer, OfferPreview} from '../../types/offer.ts';
import {Review} from '../../types/review.ts';
import {changeFavoriteStatus, fetchNearbyOffers, fetchOffer, fetchReviews, postReview} from '../api-actions.ts';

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
      .addCase(fetchOffer.rejected, (state, action) => {
        const isUnavailable = ['ERR_NETWORK', 'ECONNABORTED', 'ERR_BAD_RESPONSE'].includes(action.error.code ?? '');

        state.offer = null;
        state.offerStatus = isUnavailable ? OfferStatus.Unavailable : OfferStatus.Failed;
      })
      .addCase(fetchNearbyOffers.fulfilled, (state, action) => {
        state.nearbyOffers = action.payload;
      })
      .addCase(fetchReviews.fulfilled, (state, action) => {
        state.reviews = action.payload;
      })
      .addCase(postReview.fulfilled, (state, action) => {
        state.reviews.push(action.payload);
      })
      .addCase(changeFavoriteStatus.fulfilled, (state, action) => {
        const {id, isFavorite} = action.payload;

        if (state.offer?.id === id) {
          state.offer.isFavorite = isFavorite;
        }

        const nearby = state.nearbyOffers.find((item) => item.id === id);

        if (nearby) {
          nearby.isFavorite = isFavorite;
        }
      });
  },
});

export const {dropOffer} = offerProcess.actions;
