import {beforeEach, describe, expect, it, vi} from 'vitest';
import {renderHook} from '@testing-library/react';
import {Map} from 'leaflet';
import {COLOGNE, PARIS} from '../mocks/cities';
import useMap from './use-map';

const {fakeMap} = vi.hoisted(() => ({
  fakeMap: {addLayer: vi.fn(), setView: vi.fn()},
}));

vi.mock('leaflet', () => {
  function FakeMap() {
    return fakeMap;
  }

  return {
    Map: vi.fn(FakeMap),
    TileLayer: vi.fn(),
  };
});

describe('Hook: useMap', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should return null when there is no container', () => {
    const mapRef = {current: null};

    const {result} = renderHook(() => useMap(mapRef, PARIS));

    expect(result.current).toBeNull();
    expect(Map).not.toHaveBeenCalled();
  });

  it('should create map only once', () => {
    const mapRef = {current: document.createElement('div')};

    const {result, rerender} = renderHook(() => useMap(mapRef, PARIS));
    rerender();

    expect(result.current).toBe(fakeMap);
    expect(Map).toHaveBeenCalledTimes(1);
    expect(fakeMap.addLayer).toHaveBeenCalledTimes(1);
  });

  it('should move map when city changes', () => {
    const mapRef = {current: document.createElement('div')};
    const {rerender} = renderHook(({city}) => useMap(mapRef, city), {
      initialProps: {city: PARIS},
    });

    rerender({city: COLOGNE});

    expect(fakeMap.setView).toHaveBeenLastCalledWith(
      {lat: COLOGNE.location.latitude, lng: COLOGNE.location.longitude},
      COLOGNE.location.zoom
    );
  });
});
