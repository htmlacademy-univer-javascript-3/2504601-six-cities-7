import {ChangeEvent, FormEvent, Fragment, useState, type JSX} from 'react';
import {useAppDispatch} from '../../hooks';
import {postReview} from '../../store/api-actions.ts';
import ErrorMessage from '../error-message/error-message';

const RATING_STARS = [
  {value: '5', id: '5-stars', title: 'perfect'},
  {value: '4', id: '4-stars', title: 'good'},
  {value: '3', id: '3-stars', title: 'not bad'},
  {value: '2', id: '2-stars', title: 'badly'},
  {value: '1', id: '1-star', title: 'terribly'},
];

const MIN_REVIEW_LENGTH = 50;
const MAX_REVIEW_LENGTH = 300;

type ReviewFormProps = {
  offerId: string;
};

function ReviewForm({offerId}: ReviewFormProps): JSX.Element {
  const dispatch = useAppDispatch();
  const [formData, setFormData] = useState({rating: '', review: ''});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasError, setHasError] = useState(false);

  const handleFieldChange = (evt: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const {name, value} = evt.target;
    setFormData({...formData, [name]: value});
  };

  const handleSubmit = (evt: FormEvent<HTMLFormElement>) => {
    evt.preventDefault();
    setIsSubmitting(true);
    setHasError(false);

    void dispatch(postReview({
      offerId,
      comment: formData.review,
      rating: Number(formData.rating),
    }))
      .unwrap()
      .then(() => {
        setFormData({rating: '', review: ''});
      })
      .catch(() => {
        setHasError(true);
      })
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  const isSubmitDisabled = isSubmitting
    || formData.rating === ''
    || formData.review.length < MIN_REVIEW_LENGTH
    || formData.review.length > MAX_REVIEW_LENGTH;

  return (
    <form className="reviews__form form" action="#" method="post" onSubmit={handleSubmit}>
      <label className="reviews__label form__label" htmlFor="review">Your review</label>
      <div className="reviews__rating-form form__rating">
        {RATING_STARS.map(({value, id, title}) => (
          <Fragment key={id}>
            <input
              className="form__rating-input visually-hidden"
              name="rating"
              value={value}
              id={id}
              type="radio"
              checked={formData.rating === value}
              onChange={handleFieldChange}
              disabled={isSubmitting}
            />
            <label htmlFor={id} className="reviews__rating-label form__rating-label" title={title}>
              <svg className="form__star-image" width="37" height="33">
                <use xlinkHref="#icon-star"></use>
              </svg>
            </label>
          </Fragment>
        ))}
      </div>
      <textarea
        className="reviews__textarea form__textarea"
        id="review"
        name="review"
        placeholder="Tell how was your stay, what you like and what can be improved"
        value={formData.review}
        onChange={handleFieldChange}
        disabled={isSubmitting}
        maxLength={MAX_REVIEW_LENGTH}
      />
      <div className="reviews__button-wrapper">
        <p className="reviews__help">
          To submit review please make sure to set <span className="reviews__star">rating</span> and describe your stay with at least <b className="reviews__text-amount">50 characters</b>.
        </p>
        <button className="reviews__submit form__submit button" type="submit" disabled={isSubmitDisabled}>Submit</button>
      </div>
      {hasError && <ErrorMessage message="Failed to send your review. Please try again." />}
    </form>
  );
}

export default ReviewForm;
