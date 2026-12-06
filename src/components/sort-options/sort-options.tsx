import {useState, type JSX, memo} from 'react';
import classNames from 'classnames';
import {SortType} from '../../const';

type SortOptionsProps = {
  currentSort: SortType;
  onSortChange: (sortType: SortType) => void;
};

function SortOptions({currentSort, onSortChange}: SortOptionsProps): JSX.Element {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <form className="places__sorting" action="#" method="get">
      <span className="places__sorting-caption">Sort by</span>
      {' '}
      <span
        className="places__sorting-type"
        tabIndex={0}
        onClick={() => setIsOpen(!isOpen)}
      >
        {currentSort}
        <svg className="places__sorting-arrow" width="7" height="4">
          <use xlinkHref="#icon-arrow-select"></use>
        </svg>
      </span>
      <ul
        className={classNames(
          'places__options',
          'places__options--custom',
          {'places__options--opened': isOpen}
        )}
      >
        {Object.values(SortType).map((sortType) => (
          <li
            key={sortType}
            className={classNames('places__option', {'places__option--active': sortType === currentSort})}
            tabIndex={0}
            onClick={() => {
              onSortChange(sortType);
              setIsOpen(false);
            }}
          >
            {sortType}
          </li>
        ))}
      </ul>
    </form>
  );
}

const MemoizedSortOptions = memo(SortOptions);

export default MemoizedSortOptions;
