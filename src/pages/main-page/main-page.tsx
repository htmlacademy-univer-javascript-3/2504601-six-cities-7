import {useCallback, type JSX} from 'react';
import classNames from 'classnames';
import {CITIES} from '../../mocks/cities';
import {useAppDispatch, useAppSelector} from '../../hooks';
import {changeCity} from '../../store/app-process/app-process.ts';
import {getCity, getCityOffers, getOffersErrorStatus, getOffersLoadingStatus} from '../../store/selectors';
import {City} from '../../types/offer';
import Header from '../../components/header/header';
import CityList from '../../components/city-list/city-list';
import CitiesPlaces from '../../components/cities-places/cities-places';
import Spinner from '../../components/spinner/spinner';
import MainEmpty from '../../components/main-empty/main-empty';
import ErrorMessage from '../../components/error-message/error-message.tsx';

function MainPage(): JSX.Element {
  const dispatch = useAppDispatch();
  const city = useAppSelector(getCity);
  const cityOffers = useAppSelector(getCityOffers);
  const isOffersLoading = useAppSelector(getOffersLoadingStatus);
  const isOffersError = useAppSelector(getOffersErrorStatus);

  const handleCityClick = useCallback((selectedCity: City) => {
    dispatch(changeCity(selectedCity));
  }, [dispatch]);

  if (isOffersLoading) {
    return <Spinner />;
  }

  if (isOffersError) {
    return (
      <div className="page page--gray page--main">
        <Header isLogoActive />
        <ErrorMessage message="Server is unavailable. Please try again later." />
      </div>
    );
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
          {isEmpty ? (
            <MainEmpty cityName={city.name} />
          ) : (
            <div className="cities__places-container container">
              <CitiesPlaces key={city.name} city={city} offers={cityOffers} />
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default MainPage;
