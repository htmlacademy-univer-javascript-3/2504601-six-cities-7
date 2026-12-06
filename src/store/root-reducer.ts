import {combineReducers} from '@reduxjs/toolkit';
import {NameSpace} from '../const';
import {appProcess} from './app-process';
import {dataProcess} from './data-process';
import {offerProcess} from './offer-process';
import {userProcess} from './user-process';

export const rootReducer = combineReducers({
  [NameSpace.App]: appProcess.reducer,
  [NameSpace.Data]: dataProcess.reducer,
  [NameSpace.Offer]: offerProcess.reducer,
  [NameSpace.User]: userProcess.reducer,
});
