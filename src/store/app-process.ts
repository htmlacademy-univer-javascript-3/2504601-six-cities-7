import {PayloadAction, createSlice} from '@reduxjs/toolkit';
import {NameSpace} from '../const';
import {CITIES} from '../mocks/cities';
import {City} from '../types/offer';

type AppProcess = {
  city: City;
};

const initialState: AppProcess = {
  city: CITIES[0],
};

export const appProcess = createSlice({
  name: NameSpace.App,
  initialState,
  reducers: {
    changeCity: (state, action: PayloadAction<City>) => {
      state.city = action.payload;
    },
  },
});

export const {changeCity} = appProcess.actions;
