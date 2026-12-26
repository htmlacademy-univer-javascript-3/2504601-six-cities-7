import {describe, expect, it} from 'vitest';
import {render, screen, waitFor} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {Route, Routes} from 'react-router-dom';
import {APIRoute, AppRoute, AuthorizationStatus, NameSpace} from '../../const';
import {withRouter, withStore} from '../../test-utils/mock-component';
import {makeFakeOfferPreview, makeFakeUser} from '../../test-utils/mocks';
import BookmarkButton from './bookmark-button';

describe('Component: BookmarkButton', () => {
  it('should redirect guest to login page', async () => {
    const {withStoreComponent, mockStore} = withStore(
      <Routes>
        <Route path={AppRoute.Main} element={<BookmarkButton offerId="1" isFavorite={false} kind="offer" />} />
        <Route path={AppRoute.Login} element={<p>login page</p>} />
      </Routes>
    );
    render(withRouter(withStoreComponent));

    await userEvent.click(screen.getByRole('button'));

    expect(screen.getByText('login page')).toBeInTheDocument();
    expect(mockStore.getActions()).toEqual([]);
  });

  it.each([
    {isFavorite: false, status: 1},
    {isFavorite: true, status: 0},
  ])('should send status $status for authorized user', async ({isFavorite, status}) => {
    const {withStoreComponent, mockAxiosAdapter} = withStore(
      <BookmarkButton offerId="1" isFavorite={isFavorite} kind="place-card" />,
      {[NameSpace.User]: {authorizationStatus: AuthorizationStatus.Auth, user: makeFakeUser()}}
    );
    mockAxiosAdapter.onPost().reply(200, makeFakeOfferPreview({id: '1'}));
    render(withRouter(withStoreComponent));

    await userEvent.click(screen.getByRole('button'));

    await waitFor(() => {
      expect(mockAxiosAdapter.history.post[0]?.url).toBe(`${APIRoute.Favorite}/1/${status}`);
    });
  });
});
