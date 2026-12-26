import {describe, expect, it} from 'vitest';
import {render, screen} from '@testing-library/react';
import {NameSpace} from '../../const';
import {COLOGNE, PARIS} from '../../mocks/cities';
import {withRouter, withStore} from '../../test-utils/mock-component';
import {makeFakeOfferPreview} from '../../test-utils/mocks';
import FavoritesPage from './favorites-page';

describe('Component: FavoritesPage', () => {
  it('should render favorite offers grouped by city', () => {
    const favorites = [
      makeFakeOfferPreview({city: PARIS, isFavorite: true}),
      makeFakeOfferPreview({city: PARIS, isFavorite: true}),
      makeFakeOfferPreview({city: COLOGNE, isFavorite: true}),
    ];
    const {withStoreComponent} = withStore(<FavoritesPage />, {
      [NameSpace.Data]: {offers: [], favorites, isOffersLoading: false, isOffersError: false},
    });

    render(withRouter(withStoreComponent));

    expect(screen.getByText('Paris')).toBeInTheDocument();
    expect(screen.getByText('Cologne')).toBeInTheDocument();
    expect(screen.getAllByRole('article')).toHaveLength(3);
  });

  it('should render empty state', () => {
    const {withStoreComponent} = withStore(<FavoritesPage />);

    render(withRouter(withStoreComponent));

    expect(screen.getByText('Nothing yet saved.')).toBeInTheDocument();
  });
});
