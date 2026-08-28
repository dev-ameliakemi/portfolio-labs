import { useEffect } from 'react';
import {
  CircleMarker,
  MapContainer,
  TileLayer,
  Tooltip,
  ZoomControl,
  useMap,
} from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import type { Neighbourhood } from '../../data/types';
import { metricScore } from '../../data/neighbourhoods';
import { TONE_HEX, toneForScore } from '../../lib/tone';
import type { MapLayer } from './layers';

function valueFor(n: Neighbourhood, layer: MapLayer): number {
  return layer === 'overall' ? n.overallScore : metricScore(n, layer);
}

/** Recentre the map when the selected area changes. */
function RecenterOnSelect({ latlng }: { latlng: [number, number] | null }) {
  const map = useMap();
  useEffect(() => {
    if (latlng) map.flyTo(latlng, Math.max(map.getZoom(), 13), { duration: 0.7 });
  }, [latlng, map]);
  return null;
}

export function LiveMap({
  neighbourhoods,
  activeLayer,
  selectedId,
  onSelect,
}: {
  neighbourhoods: Neighbourhood[];
  activeLayer: MapLayer;
  selectedId?: string;
  onSelect?: (id: string) => void;
}) {
  const selected = neighbourhoods.find((n) => n.id === selectedId) ?? null;

  return (
    <MapContainer
      center={[6.53, 3.39]}
      zoom={12}
      scrollWheelZoom
      zoomControl={false}
      className="h-full w-full"
      style={{ background: '#EAF1F5' }}
    >
      <ZoomControl position="bottomright" />
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
        maxZoom={19}
      />

      {neighbourhoods.map((n) => {
        const value = valueFor(n, activeLayer);
        const color = TONE_HEX[toneForScore(value)];
        const isSelected = n.id === selectedId;
        return (
          <CircleMarker
            key={n.id}
            center={n.latlng}
            radius={isSelected ? 15 : 10}
            pathOptions={{
              color: '#ffffff',
              weight: isSelected ? 3 : 2,
              fillColor: color,
              fillOpacity: 0.92,
            }}
            eventHandlers={{ click: () => onSelect?.(n.id) }}
          >
            <Tooltip direction="top" offset={[0, -6]}>
              <span className="font-medium">{n.name}</span> · {value}
            </Tooltip>
          </CircleMarker>
        );
      })}

      <RecenterOnSelect latlng={selected ? selected.latlng : null} />
    </MapContainer>
  );
}
