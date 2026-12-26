import {describe, expect, it} from 'vitest';
import {OfferStatus} from '../../const';
import {makeFakeOffer, makeFakeOfferPreview, makeFakeReview} from '../../test-utils/mocks';
import {
  changeFavoriteStatus, fetchNearbyOffers, fetchOffer, fetchReviews, postReview
} from '../api-actions.ts';
import {dropOffer, offerProcess} from './offer-process';

describe('Reducer: offerProcess', () => {
  const emptyState = {
    offer: null,
    offerStatus: OfferStatus.Loading,
    nearbyOffers: [],
    reviews: [],
  };

  it('should return initial state with unknown action and undefined state', () => {
    expect(offerProcess.reducer(undefined, {type: ''})).toEqual(emptyState);
  });

  it('should reset data with "dropOffer"', () => {
    const state = {
      offer: makeFakeOffer(),
      offerStatus: OfferStatus.Ready,
      nearbyOffers: [makeFakeOfferPreview()],
      reviews: [makeFakeReview()],
    };

    expect(offerProcess.reducer(state, dropOffer())).toEqual(emptyState);
  });

  it('should set loading status on "fetchOffer.pending"', () => {
    const state = {...emptyState, offerStatus: OfferStatus.Failed};

    expect(offerProcess.reducer(state, fetchOffer.pending('', '1')).offerStatus).toBe(OfferStatus.Loading);
  });

  it('should save offer on "fetchOffer.fulfilled"', () => {
    const offer = makeFakeOffer();
    const result = offerProcess.reducer(emptyState, fetchOffer.fulfilled(offer, '', offer.id));

    expect(result.offer).toEqual(offer);
    expect(result.offerStatus).toBe(OfferStatus.Ready);
  });

  it('should set failed status on "fetchOffer.rejected"', () => {
    const state = {...emptyState, offer: makeFakeOffer()};
    const result = offerProcess.reducer(state, fetchOffer.rejected(null, '', '1'));

    expect(result.offer).toBeNull();
    expect(result.offerStatus).toBe(OfferStatus.Failed);
  });

  it('should save nearby offers on "fetchNearbyOffers.fulfilled"', () => {
    const nearby = [makeFakeOfferPreview(), makeFakeOfferPreview()];
    const result = offerProcess.reducer(emptyState, fetchNearbyOffers.fulfilled(nearby, '', '1'));

    expect(result.nearbyOffers).toEqual(nearby);
  });

  it('should save reviews on "fetchReviews.fulfilled"', () => {
    const reviews = [makeFakeReview(), makeFakeReview()];
    const result = offerProcess.reducer(emptyState, fetchReviews.fulfilled(reviews, '', '1'));

    expect(result.reviews).toEqual(reviews);
  });

  it('should add new review on "postReview.fulfilled"', () => {
    const oldReview = makeFakeReview();
    const newReview = makeFakeReview();
    const state = {...emptyState, reviews: [oldReview]};

    const result = offerProcess.reducer(
      state,
      postReview.fulfilled(newReview, '', {offerId: '1', comment: 'text', rating: 4})
    );

    expect(result.reviews).toEqual([oldReview, newReview]);
  });

  it('should update favorite flag of offer and nearby offers on "changeFavoriteStatus.fulfilled"', () => {
    const offer = makeFakeOffer({isFavorite: false});
    const nearby = makeFakeOfferPreview({isFavorite: false});
    const state = {...emptyState, offer, nearbyOffers: [nearby]};

    const updatedOffer = makeFakeOfferPreview({id: offer.id, isFavorite: true});
    const withOffer = offerProcess.reducer(
      state,
      changeFavoriteStatus.fulfilled(updatedOffer, '', {offerId: offer.id, status: 1})
    );
    expect(withOffer.offer?.isFavorite).toBe(true);
    expect(withOffer.nearbyOffers[0].isFavorite).toBe(false);

    const withNearby = offerProcess.reducer(
      state,
      changeFavoriteStatus.fulfilled({...nearby, isFavorite: true}, '', {offerId: nearby.id, status: 1})
    );
    expect(withNearby.offer?.isFavorite).toBe(false);
    expect(withNearby.nearbyOffers[0].isFavorite).toBe(true);
  });

  it('should set "Unavailable" status on network error', () => {
    const error = Object.assign(new Error('Network Error'), {code: 'ERR_NETWORK'});
    const result = offerProcess.reducer(emptyState, fetchOffer.rejected(error, '', '1'));

    expect(result.offerStatus).toBe(OfferStatus.Unavailable);
  });
});
