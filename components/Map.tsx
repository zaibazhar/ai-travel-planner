"use client";
import React, { useRef, useEffect } from "react";

declare global {
  interface Window {
    google?: any;
  }
}

interface MapProps {
  lat: number;
  lng: number;
  markers?: { lat: number; lng: number; label?: string; info?: string; [key: string]: any }[];
  onMarkerClick?: (marker: any) => void;
}

export default function Map({ lat, lng, markers = [], onMarkerClick }: MapProps) {
  const mapRef = useRef<HTMLDivElement>(null);


  // Google Maps script is now loaded via MapScriptLoader component

  useEffect(() => {
    if (!window.google || !mapRef.current) return;
    const map = new window.google.maps.Map(mapRef.current, {
      center: { lat, lng },
      zoom: 12,
      styles: [
        { elementType: "geometry", stylers: [{ color: "#f5f5f5" }] },
        { elementType: "labels.icon", stylers: [{ visibility: "off" }] },
        { elementType: "labels.text.fill", stylers: [{ color: "#616161" }] },
        { elementType: "labels.text.stroke", stylers: [{ color: "#f5f5f5" }] },
        { featureType: "administrative.land_parcel", elementType: "labels.text.fill", stylers: [{ color: "#bdbdbd" }] },
        { featureType: "poi", elementType: "geometry", stylers: [{ color: "#eeeeee" }] },
        { featureType: "poi", elementType: "labels.text.fill", stylers: [{ color: "#757575" }] },
        { featureType: "poi.park", elementType: "geometry", stylers: [{ color: "#e5e5e5" }] },
        { featureType: "poi.park", elementType: "labels.text.fill", stylers: [{ color: "#9e9e9e" }] },
        { featureType: "road", elementType: "geometry", stylers: [{ color: "#ffffff" }] },
        { featureType: "road.arterial", elementType: "labels.text.fill", stylers: [{ color: "#757575" }] },
        { featureType: "road.highway", elementType: "geometry", stylers: [{ color: "#dadada" }] },
        { featureType: "road.highway", elementType: "labels.text.fill", stylers: [{ color: "#616161" }] },
        { featureType: "road.local", elementType: "labels.text.fill", stylers: [{ color: "#9e9e9e" }] },
        { featureType: "transit.line", elementType: "geometry", stylers: [{ color: "#e5e5e5" }] },
        { featureType: "transit.station", elementType: "geometry", stylers: [{ color: "#eeeeee" }] },
        { featureType: "water", elementType: "geometry", stylers: [{ color: "#c9c9c9" }] },
        { featureType: "water", elementType: "labels.text.fill", stylers: [{ color: "#9e9e9e" }] },
      ],
    });

    // Markers and info windows
    const infoWindows: any[] = [];
    markers.forEach((m) => {
      const marker = new window.google.maps.Marker({
        position: { lat: m.lat, lng: m.lng },
        map,
        label: m.label,
      });
      if (m.info) {
        const infoWindow = new window.google.maps.InfoWindow({ content: m.info });
        marker.addListener("click", () => {
          infoWindows.forEach((iw) => iw.close());
          infoWindow.open(map, marker);
          if (onMarkerClick) {
            onMarkerClick(m);
          }
        });
        infoWindows.push(infoWindow);
      }
    });

    // Draw route (polyline) from main location to each marker (except the first)
    if (markers.length > 1) {
      const routePath = [
        { lat: markers[0].lat, lng: markers[0].lng },
        ...markers.slice(1).map((m) => ({ lat: m.lat, lng: m.lng })),
      ];
      new window.google.maps.Polyline({
        path: routePath,
        geodesic: true,
        strokeColor: "#4285F4",
        strokeOpacity: 0.8,
        strokeWeight: 3,
        map,
      });
    }
  }, [lat, lng, markers]);

  return (
    <div>
      <div ref={mapRef} style={{ width: "100%", height: 400, borderRadius: 8 }} />
    </div>
  );
}
