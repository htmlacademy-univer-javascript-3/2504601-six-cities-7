import {AuthorizationStatus, NameSpace, OfferStatus} from '../const';
import {PARIS} from '../mocks/cities';
import type {Offer, OfferPreview} from '../types/offer';
import type {Review} from '../types/review';
import type {State} from '../types/state';
import type {UserData} from '../types/user';

let counter = 0;
const nextId = (): string => String(++counter);

export const makeFakeOfferPreview = (overrides: Partial<OfferPreview> = {}): OfferPreview => ({
  id: nextId(),
  title: 'Test apartment',
  type: 'apartment',
  price: 120,
  rating: 4.3,
  isPremium: false,
  isFavorite: false,
  city: PARIS,
  location: {latitude: 48.85, longitude: 2.35, zoom: 16},
  previewImage: 'img/room.jpg',
  ...overrides,
});

export const makeFakeOffer = (overrides: Partial<Offer> = {}): Offer => ({
  id: nextId(),
  title: 'Test offer',
  type: 'apartment',
  price: 150,
  rating: 4.8,
  isPremium: true,
  isFavorite: false,
  city: PARIS,
  location: {latitude: 48.85, longitude: 2.35, zoom: 16},
  description: 'Nice place',
  bedrooms: 2,
  maxAdults: 4,
  goods: ['Wi-Fi', 'Heating'],
  host: {name: 'Angelina', avatarUrl: 'img/avatar-angelina.jpg', isPro: true},
  images: ['img/room.jpg', 'img/apartment-01.jpg'],
  ...overrides,
});

export const makeFakeReview = (overrides: Partial<Review> = {}): Review => ({
  id: nextId(),
  user: {name: 'Max', avatarUrl: 'img/avatar-max.jpg'},
  rating: 4,
  comment: 'A quiet cozy and picturesque place.',
  date: '2019-04-15T12:00:00.000Z',
  ...overrides,
});

export const makeFakeUser = (overrides: Partial<UserData> = {}): UserData => ({
  email: 'oliver.conner@gmail.com',
  name: 'Oliver',
  avatarUrl: 'img/avatar-max.jpg',
  isPro: false,
  token: 'secret-token',
  ...overrides,
});

export const makeFakeStore = (initialState: Partial<State> = {}): State => ({
  [NameSpace.App]: {city: PARIS},
  [NameSpace.Data]: {offers: [], favorites: [], isOffersLoading: false, isOffersError: false},
  [NameSpace.Offer]: {
    offer: null,
    offerStatus: OfferStatus.Loading,
    nearbyOffers: [],
    reviews: [],
  },
  [NameSpace.User]: {authorizationStatus: AuthorizationStatus.NoAuth, user: null},
  ...initialState,
});
