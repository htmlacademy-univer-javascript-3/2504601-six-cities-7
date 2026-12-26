import {combineReducers} from '@reduxjs/toolkit';
import {NameSpace} from '../const';
import {appProcess} from './app-process/app-process.ts';
import {dataProcess} from './data-process/data-process.ts';
import {offerProcess} from './offer-process/offer-process.ts';
import {userProcess} from './user-process/user-process.ts';

export const rootReducer = combineReducers({
  [NameSpace.App]: appProcess.reducer,
  [NameSpace.Data]: dataProcess.reducer,
  [NameSpace.Offer]: offerProcess.reducer,
  [NameSpace.User]: userProcess.reducer,
});
