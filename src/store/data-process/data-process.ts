import {createSlice} from '@reduxjs/toolkit';
import {NameSpace} from '../../const.ts';
import {OfferPreview} from '../../types/offer.ts';
import {changeFavoriteStatus, fetchFavorites, fetchOffers, logout} from '../api-actions.ts';

type DataProcess = {
  offers: OfferPreview[];
  favorites: OfferPreview[];
  isOffersLoading: boolean;
};

const initialState: DataProcess = {
  offers: [],
  favorites: [],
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
      })
      .addCase(fetchFavorites.fulfilled, (state, action) => {
        state.favorites = action.payload;
      })
      .addCase(changeFavoriteStatus.fulfilled, (state, action) => {
        const updated = action.payload;
        const offer = state.offers.find((item) => item.id === updated.id);

        if (offer) {
          offer.isFavorite = updated.isFavorite;
        }

        if (updated.isFavorite) {
          if (!state.favorites.some((item) => item.id === updated.id)) {
            state.favorites.push(updated);
          }
        } else {
          state.favorites = state.favorites.filter((item) => item.id !== updated.id);
        }
      })
      .addCase(logout.fulfilled, (state) => {
        state.favorites = [];
        state.offers.forEach((offer) => {
          offer.isFavorite = false;
        });
      });
  },
});
