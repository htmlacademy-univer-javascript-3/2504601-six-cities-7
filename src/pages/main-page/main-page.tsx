import {useState, type JSX} from 'react';
import {Link} from 'react-router-dom';
import classNames from 'classnames';
import {AppRoute} from '../../const';
import {CITIES} from '../../mocks/cities';
import {useAppDispatch, useAppSelector} from '../../hooks';
import {changeCity} from '../../store/action';
import {City} from '../../types/offer';
import CityList from '../../components/city-list/city-list';
import OfferList from '../../components/offer-list/offer-list';
import Map from '../../components/map/map';
import {SortType} from '../../const';
import {sortOffers} from '../../utils';
import SortOptions from '../../components/sort-options/sort-options';
import Spinner from '../../components/spinner/spinner';

function MainPage(): JSX.Element {
  const dispatch = useAppDispatch();
  const city = useAppSelector((state) => state.city);
  const offers = useAppSelector((state) => state.offers);
  const isOffersLoading = useAppSelector((state) => state.isOffersLoading);

  const [sortType, setSortType] = useState<SortType>(SortType.Popular);
  const [activeOfferId, setActiveOfferId] = useState<string | null>(null);

  const cityOffers = offers.filter((offer) => offer.city.name === city.name);
  const sortedOffers = sortOffers(cityOffers, sortType);
  const isEmpty = cityOffers.length === 0;

  const handleCityClick = (selectedCity: City) => {
    dispatch(changeCity(selectedCity));
  };

  if (isOffersLoading) {
    return <Spinner />;
  }

  return (
    <div className="page page--gray page--main">
      <header className="header">
        <div className="container">
          <div className="header__wrapper">
            <div className="header__left">
              <Link className="header__logo-link header__logo-link--active" to={AppRoute.Main}>
                <img className="header__logo" src="img/logo.svg" alt="6 cities logo" width="81" height="41" />
              </Link>
            </div>
            <nav className="header__nav">
              <ul className="header__nav-list">
                <li className="header__nav-item user">
                  <Link className="header__nav-link header__nav-link--profile" to={AppRoute.Favorites}>
                    <div className="header__avatar-wrapper user__avatar-wrapper"></div>
                    <span className="header__user-name user__name">Oliver.conner@gmail.com</span>
                    <span className="header__favorite-count">3</span>
                  </Link>
                </li>
                <li className="header__nav-item">
                  <Link className="header__nav-link" to={AppRoute.Login}>
                    <span className="header__signout">Sign out</span>
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </header>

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
              <section className="cities__no-places">
                <div className="cities__status-wrapper tabs__content">
                  <b className="cities__status">No places to stay available</b>
                  <p className="cities__status-description">We could not find any property available at the moment in {city.name}</p>
                </div>
              </section>
            ) : (
              <section className="cities__places places">
                <h2 className="visually-hidden">Places</h2>
                <b className="places__found">{cityOffers.length} places to stay in {city.name}</b>
                <SortOptions currentSort={sortType} onSortChange={setSortType} />
                <div className="cities__places-list places__list tabs__content">
                  <OfferList
                    offers={sortedOffers}
                    cardType="cities"
                    onOfferHover={setActiveOfferId}
                  />
                </div>
              </section>
            )}
            <div className="cities__right-section">
              {!isEmpty && (
                <Map
                  className="cities__map"
                  city={city}
                  offers={cityOffers}
                  selectedOfferId={activeOfferId}
                />
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default MainPage;
