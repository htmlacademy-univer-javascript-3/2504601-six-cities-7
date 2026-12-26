import {describe, expect, it} from 'vitest';
import {render, screen} from '@testing-library/react';
import {makeFakeReview} from '../../test-utils/mocks';
import ReviewList from './review-list';

describe('Component: ReviewList', () => {
  it('should render all reviews and their amount', () => {
    const reviews = [makeFakeReview(), makeFakeReview(), makeFakeReview()];

    render(<ReviewList reviews={reviews} />);

    expect(screen.getByRole('heading', {level: 2})).toHaveTextContent('Reviews · 3');
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
  });

  it('should render zero amount and empty list for no reviews', () => {
    render(<ReviewList reviews={[]} />);

    expect(screen.getByRole('heading', {level: 2})).toHaveTextContent('Reviews · 0');
    expect(screen.queryAllByRole('listitem')).toHaveLength(0);
  });

  it('should render 10 newest reviews first', () => {
    const reviews = Array.from({length: 12}, (_, i) => makeFakeReview({
      comment: `review ${i + 1}`,
      date: new Date(2020, i, 1).toISOString(),
    }));

    render(<ReviewList reviews={reviews} />);

    const items = screen.getAllByRole('listitem');
    expect(items).toHaveLength(10);
    expect(items[0]).toHaveTextContent('review 12');
    expect(screen.getByRole('heading')).toHaveTextContent('Reviews · 12');
  });
});
