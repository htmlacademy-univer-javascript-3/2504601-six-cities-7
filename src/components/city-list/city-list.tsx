import {JSX, memo} from 'react';
import classNames from 'classnames';
import {City} from '../../types/offer';

type CityListProps = {
  cities: City[];
  activeCity: City;
  onCityClick: (city: City) => void;
};

function CityList({cities, activeCity, onCityClick}: CityListProps): JSX.Element {
  return (
    <ul className="locations__list tabs__list">
      {cities.map((city) => (
        <li className="locations__item" key={city.name}>
          <a
            className={classNames(
              'locations__item-link',
              'tabs__item',
              {'tabs__item--active': city.name === activeCity.name}
            )}
            href="#"
            onClick={(evt) => {
              evt.preventDefault();
              onCityClick(city);
            }}
          >
            <span>{city.name}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

const MemoizedCityList = memo(CityList);

export default MemoizedCityList;
