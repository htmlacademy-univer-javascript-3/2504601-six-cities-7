import {memo, type JSX} from 'react';
import {useNavigate} from 'react-router-dom';
import classNames from 'classnames';
import {AppRoute, AuthorizationStatus, FavoriteStatus} from '../../const';
import {useAppDispatch, useAppSelector} from '../../hooks';
import {changeFavoriteStatus} from '../../store/api-actions.ts';
import {getAuthorizationStatus} from '../../store/selectors';

type BookmarkButtonProps = {
  offerId: string;
  isFavorite: boolean;
  kind: 'place-card' | 'offer';
};

const ICON_SIZE = {
  'place-card': {width: 18, height: 19},
  offer: {width: 31, height: 33},
};

function BookmarkButton({offerId, isFavorite, kind}: BookmarkButtonProps): JSX.Element {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const authorizationStatus = useAppSelector(getAuthorizationStatus);

  const handleClick = () => {
    if (authorizationStatus !== AuthorizationStatus.Auth) {
      navigate(AppRoute.Login);
      return;
    }

    dispatch(changeFavoriteStatus({
      offerId,
      status: isFavorite ? FavoriteStatus.NotFavorite : FavoriteStatus.Favorite,
    }));
  };

  return (
    <button
      className={classNames(
        `${kind}__bookmark-button`,
        {[`${kind}__bookmark-button--active`]: isFavorite},
        'button'
      )}
      type="button"
      onClick={handleClick}
    >
      <svg className={`${kind}__bookmark-icon`} width={ICON_SIZE[kind].width} height={ICON_SIZE[kind].height}>
        <use xlinkHref="#icon-bookmark"></use>
      </svg>
      <span className="visually-hidden">{isFavorite ? 'In bookmarks' : 'To bookmarks'}</span>
    </button>
  );
}

const MemoizedBookmarkButton = memo(BookmarkButton);

export default MemoizedBookmarkButton;
