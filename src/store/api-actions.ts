import {createAsyncThunk} from '@reduxjs/toolkit';
import type {AxiosInstance} from 'axios';
import {APIRoute} from '../const';
import {OfferPreview} from '../types/offer';

export const fetchOffers = createAsyncThunk<OfferPreview[], undefined, {extra: AxiosInstance}>(
  'offers/fetch',
  async (_arg, {extra: api}) => {
    const {data} = await api.get<OfferPreview[]>(APIRoute.Offers);
    return data;
  }
);
