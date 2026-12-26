import {describe, expect, it} from 'vitest';
import {makeFakeOfferPreview} from '../../test-utils/mocks';
import {changeFavoriteStatus, fetchFavorites, fetchOffers, logout} from '../api-actions.ts';
import {dataProcess} from './data-process';

describe('Reducer: dataProcess', () => {
  const emptyState = {offers: [], favorites: [], isOffersLoading: true, isOffersError: false};

  it('should return initial state with unknown action and undefined state', () => {
    expect(dataProcess.reducer(undefined, {type: ''})).toEqual(emptyState);
  });

  it('should set loading flag on "fetchOffers.pending"', () => {
    const state = {...emptyState, isOffersLoading: false};

    expect(dataProcess.reducer(state, fetchOffers.pending('', undefined)).isOffersLoading).toBe(true);
  });

  it('should save offers and drop loading flag on "fetchOffers.fulfilled"', () => {
    const offers = [makeFakeOfferPreview(), makeFakeOfferPreview()];
    const result = dataProcess.reducer(emptyState, fetchOffers.fulfilled(offers, '', undefined));

    expect(result.offers).toEqual(offers);
    expect(result.isOffersLoading).toBe(false);
  });

  it('should drop loading flag on "fetchOffers.rejected"', () => {
    const result = dataProcess.reducer(emptyState, fetchOffers.rejected(null, '', undefined));

    expect(result.isOffersLoading).toBe(false);
    expect(result.offers).toEqual([]);
  });

  it('should save favorites on "fetchFavorites.fulfilled"', () => {
    const favorites = [makeFakeOfferPreview({isFavorite: true})];
    const result = dataProcess.reducer(emptyState, fetchFavorites.fulfilled(favorites, '', undefined));

    expect(result.favorites).toEqual(favorites);
  });

  describe('"changeFavoriteStatus.fulfilled"', () => {
    it('should add offer to favorites and mark it in offers list', () => {
      const offer = makeFakeOfferPreview();
      const state = {...emptyState, offers: [offer]};
      const updated = {...offer, isFavorite: true};

      const result = dataProcess.reducer(
        state,
        changeFavoriteStatus.fulfilled(updated, '', {offerId: offer.id, status: 1})
      );

      expect(result.offers[0].isFavorite).toBe(true);
      expect(result.favorites).toEqual([updated]);
    });

    it('should not duplicate offer which is already in favorites', () => {
      const offer = makeFakeOfferPreview({isFavorite: true});
      const state = {...emptyState, offers: [offer], favorites: [offer]};

      const result = dataProcess.reducer(
        state,
        changeFavoriteStatus.fulfilled(offer, '', {offerId: offer.id, status: 1})
      );

      expect(result.favorites).toHaveLength(1);
    });

    it('should remove offer from favorites', () => {
      const offer = makeFakeOfferPreview({isFavorite: true});
      const state = {...emptyState, offers: [offer], favorites: [offer]};
      const updated = {...offer, isFavorite: false};

      const result = dataProcess.reducer(
        state,
        changeFavoriteStatus.fulfilled(updated, '', {offerId: offer.id, status: 0})
      );

      expect(result.offers[0].isFavorite).toBe(false);
      expect(result.favorites).toEqual([]);
    });
  });

  it('should clear favorites and flags on "logout.fulfilled"', () => {
    const offer = makeFakeOfferPreview({isFavorite: true});
    const state = {...emptyState, offers: [offer], favorites: [offer]};

    const result = dataProcess.reducer(state, logout.fulfilled(undefined, '', undefined));

    expect(result.favorites).toEqual([]);
    expect(result.offers[0].isFavorite).toBe(false);
  });

  it('should set error flag on "fetchOffers.rejected"', () => {
    const result = dataProcess.reducer(emptyState, fetchOffers.rejected(null, '', undefined));

    expect(result.isOffersError).toBe(true);
  });
});
