import {useEffect, useMemo, type JSX} from 'react';
import {
  getAuthorizationStatus, getNearbyOffers, getOffer, getOfferStatus, getReviews
} from '../../store/selectors';
import {Navigate, useParams} from 'react-router-dom';
import classNames from 'classnames';
import {AppRoute, AuthorizationStatus, OfferStatus} from '../../const';
import {useAppDispatch, useAppSelector} from '../../hooks';
import {dropOffer} from '../../store/offer-process/offer-process.ts';
import {fetchNearbyOffers, fetchOffer, fetchReviews} from '../../store/api-actions.ts';
import Header from '../../components/header/header';
import OfferList from '../../components/offer-list/offer-list';
import ReviewForm from '../../components/review-form/review-form';
import ReviewList from '../../components/review-list/review-list';
import Map from '../../components/map/map';
import Spinner from '../../components/spinner/spinner';
import BookmarkButton from '../../components/bookmark-button/bookmark-button.tsx';
import ErrorMessage from '../../components/error-message/error-message.tsx';
import {capitalize, pluralize} from '../../utils.ts';

const NEAR_OFFERS_COUNT = 3;

function OfferPage(): JSX.Element {
  const {id} = useParams();
  const dispatch = useAppDispatch();

  const offer = useAppSelector(getOffer);
  const offerStatus = useAppSelector(getOfferStatus);
  const nearbyOffers = useAppSelector(getNearbyOffers);
  const reviews = useAppSelector(getReviews);
  const authorizationStatus = useAppSelector(getAuthorizationStatus);

  const nearOffers = useMemo(() => nearbyOffers.slice(0, NEAR_OFFERS_COUNT), [nearbyOffers]);

  const mapPoints = useMemo(
    () => (offer ? [...nearOffers, offer] : nearOffers),
    [nearOffers, offer]
  );

  useEffect(() => {
    if (id) {
      dispatch(fetchOffer(id));
      dispatch(fetchNearbyOffers(id));
      dispatch(fetchReviews(id));
    }

    return () => {
      dispatch(dropOffer());
    };
  }, [id, dispatch]);

  if (offerStatus === OfferStatus.Unavailable) {
    return (
      <div className="page">
        <Header />
        <ErrorMessage message="Server is unavailable. Please try again later." />
      </div>
    );
  }

  if (offerStatus === OfferStatus.Failed) {
    return <Navigate to={AppRoute.NotFound} replace />;
  }

  if (offerStatus === OfferStatus.Loading || !offer || offer.id !== id) {
    return <Spinner />;
  }

  const {title, type, price, rating, isPremium, isFavorite, images, bedrooms, maxAdults, goods, host, description, city} = offer;

  return (
    <div className="page">
      <Header />

      <main className="page__main page__main--offer">
        <section className="offer">
          <div className="offer__gallery-container container">
            <div className="offer__gallery">
              {images.slice(0, 6).map((image) => (
                <div className="offer__image-wrapper" key={image}>
                  <img className="offer__image" src={image} alt="Photo studio" />
                </div>
              ))}
            </div>
          </div>
          <div className="offer__container container">
            <div className="offer__wrapper">
              {isPremium && (
                <div className="offer__mark">
                  <span>Premium</span>
                </div>
              )}
              <div className="offer__name-wrapper">
                <h1 className="offer__name">{title}</h1>
                <BookmarkButton offerId={offer.id} isFavorite={isFavorite} kind="offer" />
              </div>
              <div className="offer__rating rating">
                <div className="offer__stars rating__stars">
                  <span style={{width: `${Math.round(rating) * 20}%`}}></span>
                  <span className="visually-hidden">Rating</span>
                </div>
                <span className="offer__rating-value rating__value">{rating}</span>
              </div>
              <ul className="offer__features">
                <li className="offer__feature offer__feature--entire">{capitalize(type)}</li>
                <li className="offer__feature offer__feature--bedrooms">{pluralize(bedrooms, 'Bedroom')}</li>
                <li className="offer__feature offer__feature--adults">Max {pluralize(maxAdults, 'adult')}</li>
              </ul>
              <div className="offer__price">
                <b className="offer__price-value">&euro;{price}</b>
                <span className="offer__price-text">&nbsp;night</span>
              </div>
              <div className="offer__inside">
                <h2 className="offer__inside-title">What&apos;s inside</h2>
                <ul className="offer__inside-list">
                  {goods.map((good) => (
                    <li className="offer__inside-item" key={good}>{good}</li>
                  ))}
                </ul>
              </div>
              <div className="offer__host">
                <h2 className="offer__host-title">Meet the host</h2>
                <div className="offer__host-user user">
                  <div
                    className={classNames(
                      'offer__avatar-wrapper',
                      {'offer__avatar-wrapper--pro': host.isPro},
                      'user__avatar-wrapper'
                    )}
                  >
                    <img className="offer__avatar user__avatar" src={host.avatarUrl} width="74" height="74" alt="Host avatar" />
                  </div>
                  <span className="offer__user-name">{host.name}</span>
                  {host.isPro && <span className="offer__user-status">Pro</span>}
                </div>
                <div className="offer__description">
                  <p className="offer__text">{description}</p>
                </div>
              </div>
              <section className="offer__reviews reviews">
                <ReviewList reviews={reviews} />
                {authorizationStatus === AuthorizationStatus.Auth && <ReviewForm offerId={offer.id} />}
              </section>
            </div>
          </div>
          <Map className="offer__map" city={city} offers={mapPoints} selectedOfferId={offer.id} />
        </section>
        <div className="container">
          <section className="near-places places">
            <h2 className="near-places__title">Other places in the neighbourhood</h2>
            <div className="near-places__list places__list">
              <OfferList offers={nearOffers} cardType="near-places" />
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default OfferPage;
