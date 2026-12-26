import {describe, expect, it, vi} from 'vitest';
import {render, screen} from '@testing-library/react';
import {SortType} from '../../const';
import SortOptions from './sort-options';

describe('Component: SortOptions', () => {
  it('should render all sort options and highlight current one', () => {
    render(<SortOptions currentSort={SortType.TopRated} onSortChange={vi.fn()} />);

    expect(screen.getAllByRole('listitem')).toHaveLength(4);
    const [, option] = screen.getAllByText(SortType.TopRated);
    expect(option).toHaveClass('places__option--active');
    expect(screen.getByText(SortType.Popular)).not.toHaveClass('places__option--active');
  });
});
