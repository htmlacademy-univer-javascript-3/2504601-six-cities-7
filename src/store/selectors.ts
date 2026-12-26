import {createSelector} from '@reduxjs/toolkit';
import {NameSpace} from '../const';
import {State} from '../types/state';

export const getCity = (state: State) => state[NameSpace.App].city;

export const getOffers = (state: State) => state[NameSpace.Data].offers;
export const getOffersLoadingStatus = (state: State) => state[NameSpace.Data].isOffersLoading;

export const getOffer = (state: State) => state[NameSpace.Offer].offer;
export const getOfferStatus = (state: State) => state[NameSpace.Offer].offerStatus;
export const getNearbyOffers = (state: State) => state[NameSpace.Offer].nearbyOffers;
export const getReviews = (state: State) => state[NameSpace.Offer].reviews;

export const getAuthorizationStatus = (state: State) => state[NameSpace.User].authorizationStatus;
export const getUser = (state: State) => state[NameSpace.User].user;

export const getCityOffers = createSelector(
  [getOffers, getCity],
  (offers, city) => offers.filter((offer) => offer.city.name === city.name)
);

export const getFavoriteOffers = (state: State) => state[NameSpace.Data].favorites;
export const getFavoriteCount = (state: State) => state[NameSpace.Data].favorites.length;

export const getOffersErrorStatus = (state: State) => state[NameSpace.Data].isOffersError;
