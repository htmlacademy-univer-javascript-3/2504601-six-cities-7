import type {JSX} from 'react';
import {Review} from '../../types/review';
import ReviewItem from '../review-item/review-item';

const MAX_REVIEWS = 10;

type ReviewListProps = {
  reviews: Review[];
};

function ReviewList({reviews}: ReviewListProps): JSX.Element {
  const visibleReviews = [...reviews]
    .sort((a, b) => Date.parse(b.date) - Date.parse(a.date))
    .slice(0, MAX_REVIEWS);
  return (
    <>
      <h2 className="reviews__title">
        Reviews &middot; <span className="reviews__amount">{reviews.length}</span>
      </h2>
      <ul className="reviews__list">
        {visibleReviews.map((review) => (
          <ReviewItem key={review.id} review={review} />
        ))}
      </ul>
    </>
  );
}

export default ReviewList;

