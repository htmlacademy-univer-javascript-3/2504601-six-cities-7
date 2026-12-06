import type {JSX} from 'react';
import {OfferPreview, PlaceCardType} from '../../types/offer';
import PlaceCard from '../place-card/place-card';

type OfferListProps = {
  offers: OfferPreview[];
  cardType: PlaceCardType;
  onOfferHover?: (id: string | null) => void;
};

function OfferList({offers, cardType, onOfferHover}: OfferListProps): JSX.Element {
  return (
    <>
      {offers.map((offer) => (
        <PlaceCard
          key={offer.id}
          offer={offer}
          cardType={cardType}
          onMouseEnter={(id) => onOfferHover?.(id)}
          onMouseLeave={() => onOfferHover?.(null)}
        />
      ))}
    </>
  );
}

export default OfferList;
