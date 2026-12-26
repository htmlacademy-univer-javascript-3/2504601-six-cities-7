import {memo, useEffect, useRef, type JSX} from 'react';
import {Icon, Marker, layerGroup} from 'leaflet';
import 'leaflet/dist/leaflet.css';
import useMap from '../../hooks/use-map';
import {URL_MARKER_CURRENT, URL_MARKER_DEFAULT} from '../../const';
import {City, OfferPreview} from '../../types/offer';

type MapProps = {
  className: string;
  city: City;
  offers: Pick<OfferPreview, 'id' | 'location'>[];
  selectedOfferId?: string | null;
};

const defaultCustomIcon = new Icon({
  iconUrl: URL_MARKER_DEFAULT,
  iconSize: [27, 39],
  iconAnchor: [13.5, 39],
});

const currentCustomIcon = new Icon({
  iconUrl: URL_MARKER_CURRENT,
  iconSize: [27, 39],
  iconAnchor: [13.5, 39],
});

function Map({className, city, offers, selectedOfferId}: MapProps): JSX.Element {
  const mapRef = useRef<HTMLElement | null>(null);
  const markersRef = useRef<Record<string, Marker>>({});
  const map = useMap(mapRef, city);

  useEffect(() => {
    if (map) {
      const markerLayer = layerGroup().addTo(map);
      const markers: Record<string, Marker> = {};

      offers.forEach((offer) => {
        markers[offer.id] = new Marker({
          lat: offer.location.latitude,
          lng: offer.location.longitude,
        }, {
          icon: defaultCustomIcon,
        }).addTo(markerLayer);
      });

      markersRef.current = markers;

      return () => {
        map.removeLayer(markerLayer);
        markersRef.current = {};
      };
    }
  }, [map, offers]);

  useEffect(() => {
    Object.entries(markersRef.current).forEach(([id, marker]) => {
      marker.setIcon(id === selectedOfferId ? currentCustomIcon : defaultCustomIcon);
    });
  }, [map, offers, selectedOfferId]);

  return <section className={`${className} map`} ref={mapRef}></section>;
}

const MemoizedMap = memo(Map);

export default MemoizedMap;
