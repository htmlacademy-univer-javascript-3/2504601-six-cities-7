import {describe, expect, it, vi} from 'vitest';
import {render, screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {withRouter, withStore} from '../../test-utils/mock-component';
import {makeFakeOfferPreview} from '../../test-utils/mocks';
import OfferList from './offer-list';

describe('Component: OfferList', () => {
  it('should render cards and report hovered offer', async () => {
    const offers = [makeFakeOfferPreview(), makeFakeOfferPreview()];
    const onOfferHover = vi.fn();
    const {withStoreComponent} = withStore(
      <OfferList offers={offers} cardType="cities" onOfferHover={onOfferHover} />
    );
    render(withRouter(withStoreComponent));

    expect(screen.getAllByRole('article')).toHaveLength(2);
    await userEvent.hover(screen.getAllByRole('article')[1]);

    expect(onOfferHover).toHaveBeenLastCalledWith(offers[1].id);
  });
});
