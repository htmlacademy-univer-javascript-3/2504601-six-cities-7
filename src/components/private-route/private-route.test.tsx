import {describe, expect, it} from 'vitest';
import {render, screen} from '@testing-library/react';
import {Route, Routes} from 'react-router-dom';
import {AppRoute, AuthorizationStatus, NameSpace} from '../../const';
import {withRouter, withStore} from '../../test-utils/mock-component';
import PrivateRoute from './private-route';

describe('Component: PrivateRoute', () => {
  const renderWithStatus = (authorizationStatus: AuthorizationStatus) => {
    const {withStoreComponent} = withStore(
      <Routes>
        <Route path={AppRoute.Login} element={<p>login page</p>} />
        <Route path={AppRoute.Favorites} element={<PrivateRoute><p>private content</p></PrivateRoute>} />
      </Routes>,
      {[NameSpace.User]: {authorizationStatus, user: null}}
    );
    render(withRouter(withStoreComponent, AppRoute.Favorites));
  };

  it('should render children for authorized user', () => {
    renderWithStatus(AuthorizationStatus.Auth);

    expect(screen.getByText('private content')).toBeInTheDocument();
  });

  it('should redirect guest to login page', () => {
    renderWithStatus(AuthorizationStatus.NoAuth);

    expect(screen.getByText('login page')).toBeInTheDocument();
    expect(screen.queryByText('private content')).not.toBeInTheDocument();
  });

  it('should render spinner while status is unknown', () => {
    renderWithStatus(AuthorizationStatus.Unknown);

    expect(screen.getByRole('status')).toBeInTheDocument();
  });
});
