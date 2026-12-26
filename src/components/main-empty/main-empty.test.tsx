import {describe, expect, it} from 'vitest';
import {render, screen} from '@testing-library/react';
import MainEmpty from './main-empty';

describe('Component: MainEmpty', () => {
  it('should render correctly', () => {
    render(<MainEmpty cityName="Dusseldorf" />);

    expect(screen.getByText('No places to stay available')).toBeInTheDocument();
    expect(screen.getByText(/at the moment in Dusseldorf/i)).toBeInTheDocument();
  });
});
