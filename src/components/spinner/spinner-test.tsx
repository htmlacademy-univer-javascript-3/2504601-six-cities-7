import {describe, expect, it} from 'vitest';
import {render, screen} from '@testing-library/react';
import Spinner from './spinner';

describe('Component: Spinner', () => {
  it('should render correctly', () => {
    render(<Spinner />);

    expect(screen.getByRole('status')).toBeInTheDocument();
  });
});
