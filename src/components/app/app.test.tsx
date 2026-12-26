import {describe, expect, it} from 'vitest';
import {render, screen} from '@testing-library/react';
import {AppRoute, AuthorizationStatus, NameSpace, OfferStatus} from '../../const';
import {withRouter, withStore} from '../../test-utils/mock-component';
import {makeFakeStore, makeFakeUser} from '../../test-utils/mocks';
import type {State} from '../../types/state';
import App from './app';

describe('Application routing', () => {
  const authorizedState: Partial<State> = {
    [NameSpace.User]: {authorizationStatus: AuthorizationStatus.Auth, user: makeFakeUser()},
  };

  const renderApp = (route: string, state: Partial<State> = {}) => {
    const {withStoreComponent, mockAxiosAdapter} = withStore(<App />, {
      ...makeFakeStore(),
      ...state,
    });
    mockAxiosAdapter.onAny().reply(404, {});

    return render(withRouter(withStoreComponent, route));
  };

  it('should render main page for "/" route', () => {
    renderApp(AppRoute.Main);

    expect(screen.getByText('No places to stay available')).toBeInTheDocument();
  });

  it('should render login page for "/login" route when user is not authorized', () => {
    renderApp(AppRoute.Login);

    expect(screen.getByRole('heading', {name: 'Sign in'})).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Email')).toBeInTheDocument();
  });

  it('should redirect authorized user from "/login" to main page', () => {
    renderApp(AppRoute.Login, authorizedState);

    expect(screen.queryByRole('heading', {name: 'Sign in'})).not.toBeInTheDocument();
    expect(screen.getByText('No places to stay available')).toBeInTheDocument();
  });

  it('should redirect guest from "/favorites" to login page', () => {
    renderApp(AppRoute.Favorites);

    expect(screen.getByRole('heading', {name: 'Sign in'})).toBeInTheDocument();
  });

  it('should render favorites page for authorized user', () => {
    renderApp(AppRoute.Favorites, authorizedState);

    expect(screen.getByText('Nothing yet saved.')).toBeInTheDocument();
  });

  it('should redirect to 404 page when offer is not found', () => {
    renderApp('/offer/unknown', {
      [NameSpace.Offer]: {
        offer: null,
        offerStatus: OfferStatus.Failed,
        nearbyOffers: [],
        reviews: [],
      },
    });

    expect(screen.getByText('404 Not Found')).toBeInTheDocument();
  });

  it('should render 404 page for "/404" route', () => {
    renderApp(AppRoute.NotFound);

    expect(screen.getByText('404 Not Found')).toBeInTheDocument();
  });

  it('should render 404 page for unknown route', () => {
    renderApp('/some/unknown/path');

    expect(screen.getByText('404 Not Found')).toBeInTheDocument();
    expect(screen.getByRole('link', {name: 'Go to main page'})).toBeInTheDocument();
  });
});
