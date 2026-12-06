export type Host = {
  name: string;
  avatarUrl: string;
  isPro: boolean;
};

export type OfferPreview = {
  id: string;
  title: string;
  type: string;
  price: number;
  rating: number;
  isPremium: boolean;
  isFavorite: boolean;
  city: City;
  location: Location;
  previewImage: string;
};

export type Offer = Omit<OfferPreview, 'previewImage'> & {
  description: string;
  bedrooms: number;
  maxAdults: number;
  goods: string[];
  host: Host;
  images: string[];
};

export type PlaceCardType = 'cities' | 'near-places' | 'favorites';

export type Location = {
  latitude: number;
  longitude: number;
  zoom: number;
};

export type City = {
  name: string;
  location: Location;
};
