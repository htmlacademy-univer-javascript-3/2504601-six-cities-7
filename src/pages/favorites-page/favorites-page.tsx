import {Link} from 'react-router-dom';
import {AppRoute} from '../../const';
import OfferList from '../../components/offer-list/offer-list';
import {useAppSelector} from '../../hooks';
import Header from '../../components/header/header';
import {useMemo, type JSX} from 'react';
import {getFavoriteOffers} from '../../store/selectors';

function FavoritesPage(): JSX.Element {
  const favoriteOffers = useAppSelector(getFavoriteOffers);
  const cities = useMemo(
    () => Array.from(new Set(favoriteOffers.map((offer) => offer.city.name))),
    [favoriteOffers]
  );

  return (
    <div className="page">
      <Header />

      <main className="page__main page__main--favorites">
        <div className="page__favorites-container container">
          <section className="favorites">
            <h1 className="favorites__title">Saved listing</h1>
            <ul className="favorites__list">
              {cities.map((city) => (
                <li className="favorites__locations-items" key={city}>
                  <div className="favorites__locations locations locations--current">
                    <div className="locations__item">
                      <a className="locations__item-link" href="#">
                        <span>{city}</span>
                      </a>
                    </div>
                  </div>
                  <div className="favorites__places">
                    <OfferList
                      offers={favoriteOffers.filter((offer) => offer.city.name === city)}
                      cardType="favorites"
                    />
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
      <footer className="footer container">
        <Link className="footer__logo-link" to={AppRoute.Main}>
          <img className="footer__logo" src="img/logo.svg" alt="6 cities logo" width="64" height="33" />
        </Link>
      </footer>
    </div>
  );
}

export default FavoritesPage;
