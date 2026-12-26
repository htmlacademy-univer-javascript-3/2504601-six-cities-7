import {describe, expect, it} from 'vitest';
import {render, screen} from '@testing-library/react';
import {makeFakeReview} from '../../test-utils/mocks';
import ReviewItem from './review-item';

describe('Component: ReviewItem', () => {
  it('should render user, comment and formatted date', () => {
    const review = makeFakeReview({comment: 'Wonderful stay'});

    render(<ReviewItem review={review} />);

    expect(screen.getByText(review.user.name)).toBeInTheDocument();
    expect(screen.getByText('Wonderful stay')).toBeInTheDocument();
    expect(screen.getByText('April 2019')).toBeInTheDocument();
    expect(screen.getByAltText('Reviews avatar')).toHaveAttribute('src', review.user.avatarUrl);
  });
});
