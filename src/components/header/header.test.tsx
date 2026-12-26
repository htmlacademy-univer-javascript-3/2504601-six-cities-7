import {describe, expect, it} from 'vitest';
import {render, screen} from '@testing-library/react';
import {AuthorizationStatus, NameSpace} from '../../const';
import {withRouter, withStore} from '../../test-utils/mock-component';
import {makeFakeOfferPreview, makeFakeUser} from '../../test-utils/mocks';
import Header from './header';

describe('Component: Header', () => {
  it('should render "Sign in" link for guest', () => {
    const {withStoreComponent} = withStore(<Header />);

    render(withRouter(withStoreComponent));

    expect(screen.getByText('Sign in')).toBeInTheDocument();
    expect(screen.queryByText('Sign out')).not.toBeInTheDocument();
  });

  it('should render user email, favorites count and "Sign out" for authorized user', () => {
    const user = makeFakeUser();
    const favorites = [makeFakeOfferPreview({isFavorite: true}), makeFakeOfferPreview({isFavorite: true})];
    const {withStoreComponent} = withStore(<Header />, {
      [NameSpace.User]: {authorizationStatus: AuthorizationStatus.Auth, user},
      [NameSpace.Data]: {offers: [], favorites, isOffersLoading: false},
    });

    render(withRouter(withStoreComponent));

    expect(screen.getByText(user.email)).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();
    expect(screen.getByText('Sign out')).toBeInTheDocument();
    expect(screen.queryByText('Sign in')).not.toBeInTheDocument();
  });
});
