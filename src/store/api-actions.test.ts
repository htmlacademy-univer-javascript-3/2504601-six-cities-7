import {beforeEach, describe, expect, it} from 'vitest';
import MockAdapter from 'axios-mock-adapter';
import thunk from 'redux-thunk';
import {Action, ThunkDispatch} from '@reduxjs/toolkit';
import {configureMockStore} from '@jedmao/redux-mock-store';
import {APIRoute, FavoriteStatus} from '../const';
import {createAPI} from '../services/api';
import {makeFakeOffer, makeFakeOfferPreview, makeFakeReview, makeFakeUser} from '../test-utils/mocks';
import type {State} from '../types/state';
import {
  changeFavoriteStatus, checkAuth, fetchFavorites, fetchNearbyOffers,
  fetchOffer, fetchOffers, fetchReviews, postReview
} from './api-actions';

describe('Async actions', () => {
  const api = createAPI();
  const mockAPI = new MockAdapter(api);
  type AppThunkDispatch = ThunkDispatch<State, typeof api, Action<string>>;
  const mockStoreCreator = configureMockStore<State, Action<string>, AppThunkDispatch>([
    thunk.withExtraArgument(api),
  ]);
  let store: ReturnType<typeof mockStoreCreator>;

  const getTypes = () => store.getActions().map(({type}) => type);

  beforeEach(() => {
    mockAPI.reset();
    store = mockStoreCreator();
  });

  describe('fetchOffers', () => {
    it('should dispatch "pending" and "fulfilled" when server returns 200', async () => {
      const offers = [makeFakeOfferPreview(), makeFakeOfferPreview()];
      mockAPI.onGet(APIRoute.Offers).reply(200, offers);

      await store.dispatch(fetchOffers());

      expect(getTypes()).toEqual([fetchOffers.pending.type, fetchOffers.fulfilled.type]);
      expect(store.getActions()[1]).toMatchObject({payload: offers});
    });

    it('should dispatch "pending" and "rejected" when server returns 400', async () => {
      mockAPI.onGet(APIRoute.Offers).reply(400, []);

      await store.dispatch(fetchOffers());

      expect(getTypes()).toEqual([fetchOffers.pending.type, fetchOffers.rejected.type]);
    });
  });

  describe('fetchOffer', () => {
    it('should request one offer by id and dispatch "fulfilled"', async () => {
      const offer = makeFakeOffer();
      mockAPI.onGet(`${APIRoute.Offers}/${offer.id}`).reply(200, offer);

      await store.dispatch(fetchOffer(offer.id));

      expect(getTypes()).toEqual([fetchOffer.pending.type, fetchOffer.fulfilled.type]);
      expect(store.getActions()[1]).toMatchObject({payload: offer});
    });

    it('should dispatch "rejected" when offer is not found (404)', async () => {
      mockAPI.onGet(`${APIRoute.Offers}/unknown`).reply(404, {});

      await store.dispatch(fetchOffer('unknown'));

      expect(getTypes()).toEqual([fetchOffer.pending.type, fetchOffer.rejected.type]);
    });
  });

  describe('fetchNearbyOffers', () => {
    it('should request nearby offers and dispatch "fulfilled"', async () => {
      const nearby = [makeFakeOfferPreview()];
      mockAPI.onGet(`${APIRoute.Offers}/1/nearby`).reply(200, nearby);

      await store.dispatch(fetchNearbyOffers('1'));

      expect(getTypes()).toEqual([fetchNearbyOffers.pending.type, fetchNearbyOffers.fulfilled.type]);
      expect(store.getActions()[1]).toMatchObject({payload: nearby});
    });
  });

  describe('fetchReviews', () => {
    it('should request reviews and dispatch "fulfilled"', async () => {
      const reviews = [makeFakeReview(), makeFakeReview()];
      mockAPI.onGet(`${APIRoute.Comments}/1`).reply(200, reviews);

      await store.dispatch(fetchReviews('1'));

      expect(getTypes()).toEqual([fetchReviews.pending.type, fetchReviews.fulfilled.type]);
      expect(store.getActions()[1]).toMatchObject({payload: reviews});
    });
  });

  describe('postReview', () => {
    it('should send comment and rating and dispatch "fulfilled"', async () => {
      const review = makeFakeReview();
      mockAPI.onPost(`${APIRoute.Comments}/1`).reply(201, review);

      await store.dispatch(postReview({offerId: '1', comment: 'Great place', rating: 5}));

      expect(getTypes()).toEqual([postReview.pending.type, postReview.fulfilled.type]);
      expect(JSON.parse(mockAPI.history.post[0].data as string)).toEqual({comment: 'Great place', rating: 5});
      expect(store.getActions()[1]).toMatchObject({payload: review});
    });

    it('should dispatch "rejected" when server returns 400', async () => {
      mockAPI.onPost(`${APIRoute.Comments}/1`).reply(400, {});

      await store.dispatch(postReview({offerId: '1', comment: 'x', rating: 5}));

      expect(getTypes()).toEqual([postReview.pending.type, postReview.rejected.type]);
    });
  });

  describe('fetchFavorites', () => {
    it('should request favorites and dispatch "fulfilled"', async () => {
      const favorites = [makeFakeOfferPreview({isFavorite: true})];
      mockAPI.onGet(APIRoute.Favorite).reply(200, favorites);

      await store.dispatch(fetchFavorites());

      expect(getTypes()).toEqual([fetchFavorites.pending.type, fetchFavorites.fulfilled.type]);
      expect(store.getActions()[1]).toMatchObject({payload: favorites});
    });
  });

  describe('changeFavoriteStatus', () => {
    it('should post status 1 to add offer to favorites', async () => {
      const offer = makeFakeOfferPreview({isFavorite: true});
      mockAPI.onPost(`${APIRoute.Favorite}/${offer.id}/1`).reply(201, offer);

      await store.dispatch(changeFavoriteStatus({offerId: offer.id, status: FavoriteStatus.Favorite}));

      expect(getTypes()).toEqual([changeFavoriteStatus.pending.type, changeFavoriteStatus.fulfilled.type]);
      expect(mockAPI.history.post[0].url).toBe(`${APIRoute.Favorite}/${offer.id}/1`);
    });

    it('should post status 0 to remove offer from favorites', async () => {
      const offer = makeFakeOfferPreview({isFavorite: false});
      mockAPI.onPost(`${APIRoute.Favorite}/${offer.id}/0`).reply(200, offer);

      await store.dispatch(changeFavoriteStatus({offerId: offer.id, status: FavoriteStatus.NotFavorite}));

      expect(mockAPI.history.post[0].url).toBe(`${APIRoute.Favorite}/${offer.id}/0`);
    });
  });

  describe('checkAuth', () => {
    it('should dispatch "pending" and "fulfilled" when user is authorized', async () => {
      mockAPI.onGet(APIRoute.Login).reply(200, makeFakeUser());
      mockAPI.onGet(APIRoute.Favorite).reply(200, []);

      await store.dispatch(checkAuth());

      expect(getTypes()).toEqual(
        expect.arrayContaining([checkAuth.pending.type, checkAuth.fulfilled.type])
      );
    });

    it('should dispatch "pending" and "rejected" on 401', async () => {
      mockAPI.onGet(APIRoute.Login).reply(401, {});

      await store.dispatch(checkAuth());

      expect(getTypes()).toEqual([checkAuth.pending.type, checkAuth.rejected.type]);
    });
  });
});
