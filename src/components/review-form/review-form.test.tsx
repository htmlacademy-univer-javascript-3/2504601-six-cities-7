import {describe, expect, it} from 'vitest';
import {render, screen, waitFor} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {withStore} from '../../test-utils/mock-component';
import {makeFakeReview} from '../../test-utils/mocks';
import ReviewForm from './review-form';

describe('Component: ReviewForm', () => {
  const comment = 'a'.repeat(50);

  const fillForm = async () => {
    await userEvent.click(screen.getByTitle('good'));
    await userEvent.type(screen.getByRole('textbox'), comment);
  };

  const renderForm = (responseCode: number) => {
    const {withStoreComponent, mockAxiosAdapter} = withStore(<ReviewForm offerId="1" />);
    mockAxiosAdapter.onPost().reply(responseCode, makeFakeReview());
    render(withStoreComponent);
    return mockAxiosAdapter;
  };

  it('should enable button only when form is filled', async () => {
    renderForm(201);
    const button = screen.getByRole('button', {name: 'Submit'});

    expect(button).toBeDisabled();
    await fillForm();

    expect(button).toBeEnabled();
  });

  it('should send data and clear form on success', async () => {
    const mockAxiosAdapter = renderForm(201);
    await fillForm();

    await userEvent.click(screen.getByRole('button', {name: 'Submit'}));

    await waitFor(() => expect(screen.getByRole('textbox')).toHaveValue(''));
    expect(JSON.parse(mockAxiosAdapter.history.post[0].data as string)).toEqual({comment, rating: 4});
  });

  it('should keep text when sending fails', async () => {
    renderForm(400);
    await fillForm();

    await userEvent.click(screen.getByRole('button', {name: 'Submit'}));

    await waitFor(() => expect(screen.getByRole('textbox')).toBeEnabled());
    expect(screen.getByRole('textbox')).toHaveValue(comment);
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });
});
