import type {JSX} from 'react';
import {Provider} from 'react-redux';
import {MemoryRouter} from 'react-router-dom';
import {Action, ThunkDispatch} from '@reduxjs/toolkit';
import {configureMockStore} from '@jedmao/redux-mock-store';
import MockAdapter from 'axios-mock-adapter';
import thunk from 'redux-thunk';
import {createAPI} from '../services/api';
import type {State} from '../types/state';
import {makeFakeStore} from './mocks';

export const withRouter = (component: JSX.Element, route = '/'): JSX.Element => (
  <MemoryRouter initialEntries={[route]}>{component}</MemoryRouter>
);

export const withStore = (component: JSX.Element, initialState: Partial<State> = {}) => {
  const api = createAPI();
  const mockAxiosAdapter = new MockAdapter(api);
  type AppThunkDispatch = ThunkDispatch<State, typeof api, Action<string>>;
  const mockStoreCreator = configureMockStore<State, Action<string>, AppThunkDispatch>([
    thunk.withExtraArgument(api),
  ]);
  const mockStore = mockStoreCreator(makeFakeStore(initialState));

  return {
    withStoreComponent: <Provider store={mockStore}>{component}</Provider>,
    mockStore,
    mockAxiosAdapter,
  };
};
