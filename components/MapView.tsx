
import React, { useEffect, useRef } from 'react';
// @ts-ignore
import L from 'leaflet';
import { CONTENT_DATA, COLORS } from '../constants';

interface Props {
  onRegionSelect: (id: string) => void;
  isPanelOpen: boolean;
}

const MapView: React.FC<Props> = ({ onRegionSelect, isPanelOpen }) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<any>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstance.current) return;

    mapInstance.current = L.map(mapRef.current, {
      zoomControl: false,
      scrollWheelZoom: false,
      doubleClickZoom: false,
      attributionControl: false
    }).setView([13.7367, 100.5231], 6);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(mapInstance.current);

    Object.values(CONTENT_DATA).forEach((region) => {
      const marker = L.circleMarker(region.coords, {
        radius: 12,
        fillColor: COLORS.royalGold,
        color: "#fff",
        weight: 2,
        fillOpacity: 0.8
      }).addTo(mapInstance.current);

      marker.bindTooltip(region.name, {
        permanent: true,
        direction: 'bottom',
        className: 'header-font bg-black/80 border border-amber-400/50 text-amber-400 px-3 py-1 rounded-full text-xs shadow-lg font-bold'
      });

      marker.on('click', () => onRegionSelect(region.id));
    });

    return () => {
      if (mapInstance.current) {
        mapInstance.current.remove();
        mapInstance.current = null;
      }
    };
  }, [onRegionSelect]);

  return (
    <div 
      ref={mapRef} 
      className={`absolute inset-0 transition-all duration-700 ${isPanelOpen ? 'blur-lg grayscale brightness-[0.2] scale-105' : ''}`}
      style={{ background: '#080808' }}
    />
  );
};

export default MapView;
