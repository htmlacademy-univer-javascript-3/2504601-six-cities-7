import {describe, expect, it, vi} from 'vitest';
import {render, screen} from '@testing-library/react';
import {AMSTERDAM, CITIES} from '../../mocks/cities';
import CityList from './city-list';

describe('Component: CityList', () => {
  it('should render all cities and highlight active one', () => {
    render(<CityList cities={CITIES} activeCity={AMSTERDAM} onCityClick={vi.fn()} />);

    expect(screen.getAllByRole('link')).toHaveLength(CITIES.length);
    expect(screen.getByText('Amsterdam').closest('a')).toHaveClass('tabs__item--active');
    expect(screen.getByText('Paris').closest('a')).not.toHaveClass('tabs__item--active');
  });
});
