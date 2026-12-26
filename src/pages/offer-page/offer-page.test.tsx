import {describe, expect, it, vi} from 'vitest';
import {render, screen} from '@testing-library/react';
import {Route, Routes} from 'react-router-dom';
import {AppRoute, AuthorizationStatus, NameSpace, OfferStatus} from '../../const';
import {withRouter, withStore} from '../../test-utils/mock-component';
import {makeFakeOffer, makeFakeOfferPreview, makeFakeUser} from '../../test-utils/mocks';
import OfferPage from './offer-page';

vi.mock('../../components/map/map', () => ({
  default: ({offers, selectedOfferId}: {offers: unknown[]; selectedOfferId: string}) => (
    <div data-testid="map" data-selected={selectedOfferId}>{offers.length}</div>
  ),
}));

describe('Component: OfferPage', () => {
  const offer = makeFakeOffer({id: 'abc', title: 'My offer'});
  const nearbyOffers = Array.from({length: 5}, () => makeFakeOfferPreview());

  const renderPage = (authorizationStatus: AuthorizationStatus, offerStatus = OfferStatus.Ready) => {
    const {withStoreComponent, mockStore, mockAxiosAdapter} = withStore(
      <Routes>
        <Route path={AppRoute.Offer} element={<OfferPage />} />
      </Routes>,
      {
        [NameSpace.Offer]: {offer, offerStatus, nearbyOffers, reviews: []},
        [NameSpace.User]: {authorizationStatus, user: makeFakeUser()},
      }
    );
    mockAxiosAdapter.onAny().reply(404);
    render(withRouter(withStoreComponent, '/offer/abc'));
    return mockStore;
  };

  it('should request data and render offer with three nearby places', () => {
    const mockStore = renderPage(AuthorizationStatus.NoAuth);

    expect(mockStore.getActions().map(({type}) => type)).toEqual(
      expect.arrayContaining(['offer/fetch/pending', 'offer/fetchNearby/pending', 'reviews/fetch/pending'])
    );
    expect(screen.getByRole('heading', {level: 1, name: 'My offer'})).toBeInTheDocument();
    expect(screen.getAllByRole('article')).toHaveLength(3);
    expect(screen.queryByText('Your review')).not.toBeInTheDocument();
  });

  it('should render review form for authorized user', () => {
    renderPage(AuthorizationStatus.Auth);

    expect(screen.getByText('Your review')).toBeInTheDocument();
  });

  it('should render spinner while offer is loading', () => {
    renderPage(AuthorizationStatus.NoAuth, OfferStatus.Loading);

    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('should show current offer and three nearby places on map', () => {
    renderPage(AuthorizationStatus.NoAuth);

    expect(screen.getByTestId('map')).toHaveTextContent('4');
    expect(screen.getByTestId('map')).toHaveAttribute('data-selected', 'abc');
  });
});
