import {createAsyncThunk} from '@reduxjs/toolkit';
import type {AxiosInstance} from 'axios';
import {APIRoute} from '../const';
import {OfferPreview} from '../types/offer';
import {saveToken, dropToken} from '../services/token';
import {AuthData, UserData} from '../types/user';

export const fetchOffers = createAsyncThunk<OfferPreview[], undefined, {extra: AxiosInstance}>(
  'offers/fetch',
  async (_arg, {extra: api}) => {
    const {data} = await api.get<OfferPreview[]>(APIRoute.Offers);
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
