import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from 'react-leaflet';
import { useEffect } from 'react';
import type { Need } from '../types';
import {
  HeartPulse, Truck, Utensils, Home, Radio, LifeBuoy,
  Droplets, Users, BookOpen, Wrench, MapPin, Filter
} from 'lucide-react';

interface MapViewProps {
  needs: Need[];
  isDark: boolean;
}

const URGENCY_COLORS: Record<number, string> = {
  5: '#ef4444',
  4: '#f97316',
  3: '#eab308',
  2: '#3b82f6',
  1: '#22c55e',
};

const URGENCY_LABELS: Record<number, string> = {
  5: 'Critical',
  4: 'High',
  3: 'Medium',
  2: 'Low',
  1: 'Routine',
};

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  'Medical': <HeartPulse size={14} />,
  'Logistics': <Truck size={14} />,
  'Food': <Utensils size={14} />,
  'Shelter': <Home size={14} />,
  'Communication': <Radio size={14} />,
  'Rescue': <LifeBuoy size={14} />,
  'Water': <Droplets size={14} />,
  'Counseling': <Users size={14} />,
  'Education': <BookOpen size={14} />,
  'Infrastructure': <Wrench size={14} />,
};

function MapUpdater({ needs }: { needs: Need[] }) {
  const map = useMap();
  useEffect(() => {
    if (needs.length > 0) {
      const coords = needs.filter(n => n.coordinates).map(n => n.coordinates!);
      if (coords.length === 1) {
        map.flyTo(coords[0], 13, { duration: 1 });
      } else if (coords.length > 1) {
        map.flyToBounds(coords, { padding: [50, 50], duration: 1 });
      }
    }
  }, [needs.length]);
  return null;
}

export default function MapView({ needs, isDark }: MapViewProps) {
  return (
    <div className="h-full bg-[var(--color-card-bg)] rounded-2xl border border-[var(--color-border-light)] flex flex-col overflow-hidden">
      {/* Map Header */}
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-[var(--color-border-light)]">
        <div className="flex items-center gap-2.5">
          <h2 className="text-sm font-semibold text-[var(--color-text-heading)]">Live Triage Map</h2>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-[11px] font-medium text-green-600">Live</span>
          </div>
        </div>
        <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-medium text-[var(--color-primary)] hover:bg-[var(--color-primary-light)] transition-colors cursor-pointer">
          <Filter size={12} />
          Filters
        </button>
      </div>

      {/* Map */}
      <div className="flex-1 relative">
        <MapContainer
          center={[26.9124, 75.7873]}
          zoom={12}
          style={{ height: '100%', width: '100%' }}
          zoomControl={true}
        >
          <TileLayer
            attribution='&copy; <a href="https://carto.com/">CARTO</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url={isDark 
              ? "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
              : "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
            }
          />
          <MapUpdater needs={needs} />

          {needs.map(need => {
            if (!need.coordinates) return null;
            const color = URGENCY_COLORS[need.urgency_level] || '#3b82f6';
            return (
              <CircleMarker
                key={need.id}
                center={need.coordinates}
                radius={need.urgency_level >= 4 ? 12 : 9}
                pathOptions={{
                  color: color,
                  fillColor: color,
                  fillOpacity: 0.35,
                  weight: 2.5,
                  opacity: 0.75,
                }}
              >
                <Popup>
                  <div className="min-w-[200px]">
                    <div className="flex items-center gap-2 mb-2">
                      <span style={{ color }}>{CATEGORY_ICONS[need.category] || <MapPin size={14} />}</span>
                      <span className="font-semibold text-sm">{need.title}</span>
                    </div>
                    <div className="flex items-center gap-2 mb-2">
                      <span
                        className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase"
                        style={{ backgroundColor: `${color}18`, color }}
                      >
                        {URGENCY_LABELS[need.urgency_level]}
                      </span>
                      <span className="text-xs text-gray-500">{need.category}</span>
                    </div>
                    <p className="text-xs text-gray-600 leading-relaxed">{need.summary}</p>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {need.required_skills.map(skill => (
                        <span key={skill} className="px-1.5 py-0.5 rounded text-[10px] bg-[var(--color-badge-gray)] text-[var(--color-text-muted)] border border-[var(--color-border-light)]">{skill}</span>
                      ))}
                    </div>
                  </div>
                </Popup>
              </CircleMarker>
            );
          })}
        </MapContainer>

        {/* Legend */}
        <div className="absolute bottom-3 left-3 z-[1000] bg-[var(--color-card-bg)]/90 backdrop-blur-sm rounded-lg px-3 py-2 border border-[var(--color-border-light)] shadow-sm">
          <div className="flex items-center gap-3">
            {[
              { level: 5, label: 'Critical' },
              { level: 4, label: 'High' },
              { level: 3, label: 'Medium' },
              { level: 2, label: 'Low' },
              { level: 1, label: 'Routine' },
            ].map(({ level, label }) => (
              <div key={level} className="flex items-center gap-1">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: URGENCY_COLORS[level] }} />
                <span className="text-[10px] text-[var(--color-text-muted)] font-medium">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
