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
});
