import {createAsyncThunk} from '@reduxjs/toolkit';
import type {AxiosInstance} from 'axios';
import {APIRoute} from '../const.ts';
import {Offer, OfferPreview} from '../types/offer.ts';
import {saveToken, dropToken} from '../services/token.ts';
import {AuthData, UserData} from '../types/user.ts';
import {Review} from '../types/review.ts';
import {FavoriteStatus} from '../const.ts';

type ReviewData = {
  offerId: string;
  comment: string;
  rating: number;
};

type FavoriteData = {
  offerId: string;
  status: FavoriteStatus;
};

export const fetchFavorites = createAsyncThunk<OfferPreview[], undefined, {extra: AxiosInstance}>(
  'favorites/fetch',
  async (_arg, {extra: api}) => {
    const {data} = await api.get<OfferPreview[]>(APIRoute.Favorite);
    return data;
  }
);

export const changeFavoriteStatus = createAsyncThunk<OfferPreview, FavoriteData, {extra: AxiosInstance}>(
  'favorites/changeStatus',
  async ({offerId, status}, {extra: api}) => {
    const {data} = await api.post<OfferPreview>(`${APIRoute.Favorite}/${offerId}/${status}`);
    return data;
  }
);

export const fetchOffers = createAsyncThunk<OfferPreview[], undefined, {extra: AxiosInstance}>(
  'offers/fetch',
  async (_arg, {extra: api}) => {
    const {data} = await api.get<OfferPreview[]>(APIRoute.Offers);
    return data;
  }
);

export const fetchOffer = createAsyncThunk<Offer, string, {extra: AxiosInstance}>(
  'offer/fetch',
  async (id, {extra: api}) => {
    const {data} = await api.get<Offer>(`${APIRoute.Offers}/${id}`);
    return data;
  }
);

export const fetchNearbyOffers = createAsyncThunk<OfferPreview[], string, {extra: AxiosInstance}>(
  'offer/fetchNearby',
  async (id, {extra: api}) => {
    const {data} = await api.get<OfferPreview[]>(`${APIRoute.Offers}/${id}/nearby`);
    return data;
  }
);

export const fetchReviews = createAsyncThunk<Review[], string, {extra: AxiosInstance}>(
  'reviews/fetch',
  async (id, {extra: api}) => {
    const {data} = await api.get<Review[]>(`${APIRoute.Comments}/${id}`);
    return data;
  }
);

export const postReview = createAsyncThunk<Review, ReviewData, {extra: AxiosInstance}>(
  'reviews/post',
  async ({offerId, comment, rating}, {extra: api}) => {
    const {data} = await api.post<Review>(`${APIRoute.Comments}/${offerId}`, {comment, rating});
    return data;
  }
);

export const checkAuth = createAsyncThunk<UserData, undefined, {extra: AxiosInstance}>(
  'user/checkAuth',
  async (_arg, {extra: api, dispatch}) => {
    const {data} = await api.get<UserData>(APIRoute.Login);
    dispatch(fetchFavorites());
    return data;
  }
);

export const login = createAsyncThunk<UserData, AuthData, {extra: AxiosInstance}>(
  'user/login',
  async ({email, password}, {extra: api, dispatch}) => {
    const {data} = await api.post<UserData>(APIRoute.Login, {email, password});
    saveToken(data.token);
    dispatch(fetchOffers());
    dispatch(fetchFavorites());
    return data;
  }
);

export const logout = createAsyncThunk<void, undefined, {extra: AxiosInstance}>(
  'user/logout',
  async (_arg, {extra: api}) => {
    await api.delete(APIRoute.Logout);
    dropToken();
  }
);
