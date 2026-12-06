import {memo, type JSX} from 'react';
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
        <PlaceCard key={offer.id} offer={offer} cardType={cardType} onHover={onOfferHover} />
      ))}
    </>
  );
}

const MemoizedOfferList = memo(OfferList);

export default MemoizedOfferList;
