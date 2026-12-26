import {describe, expect, it, vi} from 'vitest';
import {render, screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {NameSpace} from '../../const';
import {COLOGNE} from '../../mocks/cities';
import {withRouter, withStore} from '../../test-utils/mock-component';
import {makeFakeOfferPreview} from '../../test-utils/mocks';
import {changeCity} from '../../store/app-process/app-process';
import MainPage from './main-page';

vi.mock('../../components/map/map', () => ({default: () => <div />}));

describe('Component: MainPage', () => {
  const renderPage = (isOffersLoading = false) => {
    const {withStoreComponent, mockStore} = withStore(<MainPage />, {
      [NameSpace.Data]: {offers: [makeFakeOfferPreview()], favorites: [], isOffersLoading, isOffersError: false},
    });
    render(withRouter(withStoreComponent));
    return mockStore;
  };

  it('should render offers of current city', () => {
    renderPage();

    expect(screen.getByText(
      (_, element) => element?.textContent === '1 place to stay in Paris'
    )).toBeInTheDocument();
  });

  it('should render spinner while offers are loading', () => {
    renderPage(true);

    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('should dispatch "changeCity" on city click', async () => {
    const mockStore = renderPage();

    await userEvent.click(screen.getByText('Cologne'));

    expect(mockStore.getActions()).toEqual([changeCity(COLOGNE)]);
  });

  it('should render server error message', () => {
    const {withStoreComponent} = withStore(<MainPage />, {
      [NameSpace.Data]: {offers: [], favorites: [], isOffersLoading: false, isOffersError: true},
    });

    render(withRouter(withStoreComponent));

    expect(screen.getByRole('alert')).toHaveTextContent('Server is unavailable');
  });
});
