import {createAsyncThunk} from '@reduxjs/toolkit';
import type {AxiosInstance} from 'axios';
import {APIRoute} from '../const';
import {Offer, OfferPreview} from '../types/offer';
import {saveToken, dropToken} from '../services/token';
import {AuthData, UserData} from '../types/user';
import {Review} from '../types/review';

type ReviewData = {
  offerId: string;
  comment: string;
  rating: number;
};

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
  async (_arg, {extra: api}) => {
    const {data} = await api.get<UserData>(APIRoute.Login);
    return data;
  }
);

export const login = createAsyncThunk<UserData, AuthData, {extra: AxiosInstance}>(
  'user/login',
  async ({email, password}, {extra: api}) => {
    const {data} = await api.post<UserData>(APIRoute.Login, {email, password});
    saveToken(data.token);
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
