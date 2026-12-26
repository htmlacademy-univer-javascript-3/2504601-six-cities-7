import {useMemo, useState, type JSX} from 'react';
import {SortType} from '../../const';
import {pluralize, sortOffers} from '../../utils';
import {City, OfferPreview} from '../../types/offer';
import SortOptions from '../sort-options/sort-options';
import OfferList from '../offer-list/offer-list';
import Map from '../map/map';

type CitiesPlacesProps = {
  city: City;
  offers: OfferPreview[];
};

function CitiesPlaces({city, offers}: CitiesPlacesProps): JSX.Element {
  const [sortType, setSortType] = useState<SortType>(SortType.Popular);
  const [activeOfferId, setActiveOfferId] = useState<string | null>(null);

  const sortedOffers = useMemo(() => sortOffers(offers, sortType), [offers, sortType]);

  return (
    <>
      <section className="cities__places places">
        <h2 className="visually-hidden">Places</h2>
        <b className="places__found">{pluralize(offers.length, 'place')} to stay in {city.name}</b>
        <SortOptions currentSort={sortType} onSortChange={setSortType} />
        <div className="cities__places-list places__list tabs__content">
          <OfferList offers={sortedOffers} cardType="cities" onOfferHover={setActiveOfferId} />
        </div>
      </section>
      <div className="cities__right-section">
        <Map className="cities__map" city={city} offers={offers} selectedOfferId={activeOfferId} />
      </div>
    </>
  );
}

export default CitiesPlaces;
