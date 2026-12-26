import {beforeEach, describe, expect, it, vi} from 'vitest';
import {render} from '@testing-library/react';
import {URL_MARKER_CURRENT, URL_MARKER_DEFAULT} from '../../const';
import {PARIS} from '../../mocks/cities';
import {makeFakeOfferPreview} from '../../test-utils/mocks';
import Map from './map';

const {markers, fakeMap} = vi.hoisted(() => ({
  markers: [] as {setIcon: ReturnType<typeof vi.fn>}[],
  fakeMap: {removeLayer: vi.fn()},
}));

vi.mock('../../hooks/use-map', () => ({default: () => fakeMap}));

vi.mock('leaflet', () => {
  function FakeIcon(options: object) {
    return options;
  }

  function FakeMarker() {
    const marker = {setIcon: vi.fn(), addTo: () => marker};
    markers.push(marker);
    return marker;
  }

  return {
    Icon: vi.fn(FakeIcon),
    Marker: vi.fn(FakeMarker),
    layerGroup: () => ({
      addTo() {
        return this;
      },
    }),
  };
});

describe('Component: Map', () => {
  const offers = [makeFakeOfferPreview(), makeFakeOfferPreview()];

  beforeEach(() => {
    markers.length = 0;
    fakeMap.removeLayer.mockClear();
  });

  it('should create marker for every offer and highlight selected one', () => {
    const {container} = render(
      <Map className="cities__map" city={PARIS} offers={offers} selectedOfferId={offers[1].id} />
    );

    expect(container.querySelector('section')).toHaveClass('cities__map', 'map');
    expect(markers).toHaveLength(2);
    expect(markers[0].setIcon.mock.lastCall?.[0]).toMatchObject({iconUrl: URL_MARKER_DEFAULT});
    expect(markers[1].setIcon.mock.lastCall?.[0]).toMatchObject({iconUrl: URL_MARKER_CURRENT});
  });

  it('should remove markers layer on unmount', () => {
    const {unmount} = render(<Map className="cities__map" city={PARIS} offers={offers} />);

    unmount();

    expect(fakeMap.removeLayer).toHaveBeenCalledTimes(1);
  });
});
