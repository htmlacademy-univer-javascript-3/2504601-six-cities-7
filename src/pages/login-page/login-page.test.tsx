import {describe, expect, it} from 'vitest';
import {render, screen, waitFor} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {withRouter, withStore} from '../../test-utils/mock-component';
import {makeFakeUser} from '../../test-utils/mocks';
import LoginPage from './login-page';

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
});
