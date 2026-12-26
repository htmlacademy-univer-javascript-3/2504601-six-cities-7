import {describe, expect, it, vi} from 'vitest';
import {render, screen} from '@testing-library/react';
import {withRouter, withStore} from '../../test-utils/mock-component';
import {makeFakeOfferPreview} from '../../test-utils/mocks';
import PlaceCard from './place-card';
import userEvent from '@testing-library/user-event';

describe('Component: PlaceCard', () => {
  const renderCard = (overrides = {}) => {
    const offer = makeFakeOfferPreview(overrides);
    const {withStoreComponent} = withStore(<PlaceCard offer={offer} cardType="cities" />);
    render(withRouter(withStoreComponent));
    return offer;
  };

  it('should render offer data', () => {
    const offer = renderCard({title: 'Canal view', price: 132});

    expect(screen.getByText('Canal view')).toBeInTheDocument();
    expect(screen.getByText('€132')).toBeInTheDocument();
    expect(screen.getByText('Apartment')).toBeInTheDocument();
    expect(screen.getByAltText('Place image')).toHaveAttribute('src', offer.previewImage);
    expect(screen.getByRole('link', {name: 'Canal view'})).toHaveAttribute('href', `/offer/${offer.id}`);
  });

  it('should render "Premium" mark only for premium offers', () => {
    renderCard({isPremium: true});

    expect(screen.getByText('Premium')).toBeInTheDocument();
  });

  it('should not render "Premium" mark for regular offers', () => {
    renderCard({isPremium: false});

    expect(screen.queryByText('Premium')).not.toBeInTheDocument();
  });

  it('should render "In bookmarks" for favorite offers', () => {
    renderCard({isFavorite: true});

    expect(screen.getByText('In bookmarks')).toBeInTheDocument();
  });

  it('should render "To bookmarks" for not favorite offers', () => {
    renderCard({isFavorite: false});

    expect(screen.getByText('To bookmarks')).toBeInTheDocument();
  });

  it('should report hover and unhover', async () => {
    const onHover = vi.fn();
    const offer = makeFakeOfferPreview();
    const {withStoreComponent} = withStore(<PlaceCard offer={offer} cardType="cities" onHover={onHover} />);
    render(withRouter(withStoreComponent));

    await userEvent.hover(screen.getByRole('article'));
    expect(onHover).toHaveBeenLastCalledWith(offer.id);

    await userEvent.unhover(screen.getByRole('article'));
    expect(onHover).toHaveBeenLastCalledWith(null);
  });
});
