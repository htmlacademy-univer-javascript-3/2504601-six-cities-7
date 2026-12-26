import {SortType} from './const';
import {OfferPreview} from './types/offer';

export const sortOffers = (offers: OfferPreview[], sortType: SortType): OfferPreview[] => {
  switch (sortType) {
    case SortType.PriceLowToHigh:
      return offers.slice().sort((a, b) => a.price - b.price);
    case SortType.PriceHighToLow:
      return offers.slice().sort((a, b) => b.price - a.price);
    case SortType.TopRated:
      return offers.slice().sort((a, b) => b.rating - a.rating);
    default:
      return offers;
  }
};

export const capitalize = (text: string): string => text.charAt(0).toUpperCase() + text.slice(1);

export const pluralize = (count: number, word: string): string => `${count} ${word}${count === 1 ? '' : 's'}`;
