import {describe, expect, it} from 'vitest';
import {render, screen} from '@testing-library/react';
import {withRouter} from '../../test-utils/mock-component';
import NotFoundPage from './not-found-page';

describe('Component: NotFoundPage', () => {
  it('should render message and link to the main page', () => {
    render(withRouter(<NotFoundPage />));

    expect(screen.getByText('404 Not Found')).toBeInTheDocument();
    expect(screen.getByRole('link', {name: 'Go to main page'})).toHaveAttribute('href', '/');
  });
});
