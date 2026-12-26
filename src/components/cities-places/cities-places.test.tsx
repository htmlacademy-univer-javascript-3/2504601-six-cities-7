import {describe, expect, it, vi} from 'vitest';
import {render, screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {SortType} from '../../const';
import {PARIS} from '../../mocks/cities';
import {withRouter, withStore} from '../../test-utils/mock-component';
import {makeFakeOfferPreview} from '../../test-utils/mocks';
import CitiesPlaces from './cities-places';

vi.mock('../map/map', () => ({
  default: ({selectedOfferId}: {selectedOfferId?: string | null}) => (
    <div data-testid="map">{selectedOfferId}</div>
  ),
}));

describe('Component: CitiesPlaces', () => {
  const offers = [makeFakeOfferPreview({price: 200}), makeFakeOfferPreview({price: 100})];

  const renderComponent = () => {
    const {withStoreComponent} = withStore(<CitiesPlaces city={PARIS} offers={offers} />);
    render(withRouter(withStoreComponent));
  };

  const getPrices = () => screen.getAllByText(/€\d+/).map((element) => element.textContent);

  it('should sort offers by price', async () => {
    renderComponent();
    expect(getPrices()).toEqual(['€200', '€100']);

    await userEvent.click(screen.getAllByText(SortType.Popular)[0]);
    await userEvent.click(screen.getByText(SortType.PriceLowToHigh));

    expect(getPrices()).toEqual(['€100', '€200']);
  });

  it('should pass hovered offer to map', async () => {
    renderComponent();

    await userEvent.hover(screen.getAllByRole('article')[0]);

    expect(screen.getByTestId('map')).toHaveTextContent(offers[0].id);
  });
});
