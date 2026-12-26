import {describe, expect, it, vi} from 'vitest';
import {render, screen} from '@testing-library/react';
import {SortType} from '../../const';
import SortOptions from './sort-options';
import userEvent from '@testing-library/user-event';

describe('Component: SortOptions', () => {
  it('should render all sort options and highlight current one', () => {
    render(<SortOptions currentSort={SortType.TopRated} onSortChange={vi.fn()} />);

    expect(screen.getAllByRole('listitem')).toHaveLength(4);
    const [, option] = screen.getAllByText(SortType.TopRated);
    expect(option).toHaveClass('places__option--active');
    expect(screen.getByText(SortType.Popular)).not.toHaveClass('places__option--active');
  });

  it('should open list, call "onSortChange" and close list', async () => {
    const onSortChange = vi.fn();
    render(<SortOptions currentSort={SortType.Popular} onSortChange={onSortChange} />);
    const list = screen.getByRole('list');

    await userEvent.click(screen.getAllByText(SortType.Popular)[0]);
    expect(list).toHaveClass('places__options--opened');

    await userEvent.click(screen.getByText(SortType.TopRated));
    expect(onSortChange).toHaveBeenCalledWith(SortType.TopRated);
    expect(list).not.toHaveClass('places__options--opened');
  });
});
