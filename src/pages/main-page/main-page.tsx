import {useCallback, type JSX} from 'react';
import classNames from 'classnames';
import {CITIES} from '../../mocks/cities';
import {useAppDispatch, useAppSelector} from '../../hooks';
import {changeCity} from '../../store/app-process';
import {getCity, getCityOffers, getOffersLoadingStatus} from '../../store/selectors';
import {City} from '../../types/offer';
import Header from '../../components/header/header';
import CityList from '../../components/city-list/city-list';
import CitiesPlaces from '../../components/cities-places/cities-places';
import Spinner from '../../components/spinner/spinner';

function MainPage(): JSX.Element {
  const dispatch = useAppDispatch();
  const city = useAppSelector(getCity);
  const cityOffers = useAppSelector(getCityOffers);
  const isOffersLoading = useAppSelector(getOffersLoadingStatus);

  const handleCityClick = useCallback((selectedCity: City) => {
    dispatch(changeCity(selectedCity));
  }, [dispatch]);

  if (isOffersLoading) {
    return <Spinner />;
  }

  const isEmpty = cityOffers.length === 0;

  return (
    <div className="page page--gray page--main">
      <Header isLogoActive />

      <main className={classNames('page__main', 'page__main--index', {'page__main--index-empty': isEmpty})}>
        <h1 className="visually-hidden">Cities</h1>
        <div className="tabs">
          <section className="locations container">
            <CityList cities={CITIES} activeCity={city} onCityClick={handleCityClick} />
          </section>
        </div>
        <div className="cities">
          <div className={classNames('cities__places-container', {'cities__places-container--empty': isEmpty}, 'container')}>
            {isEmpty ? (
              <>
                <section className="cities__no-places">
                  <div className="cities__status-wrapper tabs__content">
                    <b className="cities__status">No places to stay available</b>
                    <p className="cities__status-description">We could not find any property available at the moment in {city.name}</p>
                  </div>
                </section>
                <div className="cities__right-section"></div>
              </>
            ) : (
              <CitiesPlaces key={city.name} city={city} offers={cityOffers} />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default MainPage;
