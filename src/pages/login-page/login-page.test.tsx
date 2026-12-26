import {describe, expect, it} from 'vitest';
import {render, screen, waitFor} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {withRouter, withStore} from '../../test-utils/mock-component';
import {makeFakeUser} from '../../test-utils/mocks';
import LoginPage from './login-page';
import {CITIES} from '../../mocks/cities.ts';

describe('Component: LoginPage', () => {
  const submit = async (password: string) => {
    const {withStoreComponent, mockAxiosAdapter, mockStore} = withStore(<LoginPage />);
    mockAxiosAdapter.onPost().reply(200, makeFakeUser());
    render(withRouter(withStoreComponent));

    await userEvent.type(screen.getByPlaceholderText('Email'), 'test@test.ru');
    await userEvent.type(screen.getByPlaceholderText('Password'), password);
    await userEvent.click(screen.getByRole('button', {name: 'Sign in'}));

    return {mockAxiosAdapter, mockStore};
  };

  it('should send email and password', async () => {
    const {mockAxiosAdapter} = await submit('abc123');

    await waitFor(() => expect(mockAxiosAdapter.history.post).toHaveLength(1));
    expect(JSON.parse(mockAxiosAdapter.history.post[0].data as string))
      .toEqual({email: 'test@test.ru', password: 'abc123'});
  });

  it('should not send password made of spaces', async () => {
    const {mockStore} = await submit('   ');

    expect(mockStore.getActions()).toEqual([]);
  });

  it('should show error for password without digits', async () => {
    const {mockStore} = await submit('abcdef');

    expect(screen.getByRole('alert')).toHaveTextContent('letter and one digit');
    expect(mockStore.getActions()).toEqual([]);
  });

  it('should choose city on random city click', async () => {
    const {withStoreComponent, mockStore} = withStore(<LoginPage />);
    render(withRouter(withStoreComponent));
    const names = CITIES.map(({name}) => name).join('|');

    await userEvent.click(screen.getByRole('link', {name: new RegExp(`^(${names})$`)}));

    expect(mockStore.getActions()[0].type).toBe('APP/changeCity');
  });
});
