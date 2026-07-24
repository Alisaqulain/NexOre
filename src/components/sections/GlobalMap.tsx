"use client";

import { useCallback, useState } from "react";
import { GoogleMap, useJsApiLoader, Marker, InfoWindow } from "@react-google-maps/api";
import {
  MAP_STYLES,
  MAP_MARKERS,
  MAP_INFO_LABEL,
  HQ_MARKER_ID,
  MAP_DEFAULT_CENTER,
  MAP_DEFAULT_ZOOM,
} from "@/lib/map-config";

const containerStyle = { width: "100%", height: "100%" };

function InfoWindowContent() {
  return (
    <div
      style={{
        margin: 0,
        padding: "6px 8px",
        fontFamily: "Arial, Helvetica, sans-serif",
        fontSize: "14px",
        fontWeight: 400,
        color: "#000000",
        lineHeight: 1.4,
        whiteSpace: "nowrap",
      }}
    >
      {MAP_INFO_LABEL}
    </div>
  );
}

function FallbackMap() {
  return (
    <div className="relative w-full h-full bg-[#f2f2f2]">
      <iframe
        title="NexOre Global Trading World Map"
        src="https://www.google.com/maps/embed?pb=!1m2!2m1!1s51.5131,-0.1195!5e0!3m2!1sen!2suk!4v1!5m2!1sen!2suk&z=2"
        width="100%"
        height="100%"
        style={{ border: 0, filter: "grayscale(100%) contrast(0.9) brightness(1.1)" }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
      <p className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[10px] text-gray-500 bg-white/80 px-2 py-1 rounded">
        Add NEXT_PUBLIC_GOOGLE_MAPS_API_KEY for the full interactive map
      </p>
    </div>
  );
}

export function GlobalMap() {
  const [activeMarkerId, setActiveMarkerId] = useState<string | null>(HQ_MARKER_ID);
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ?? "";

  const { isLoaded, loadError } = useJsApiLoader({
    id: "nexore-google-map",
    googleMapsApiKey: apiKey,
  });

  const activeMarker = MAP_MARKERS.find((m) => m.id === activeMarkerId);

  const handleMarkerClick = useCallback((id: string) => {
    setActiveMarkerId(id);
  }, []);

  const handleMapClick = useCallback(() => {
    setActiveMarkerId(null);
  }, []);

  const handleMapLoad = useCallback(() => {
    setActiveMarkerId(HQ_MARKER_ID);
  }, []);

  if (!apiKey || loadError) {
    return <FallbackMap />;
  }

  if (!isLoaded) {
    return <div className="w-full h-full bg-[#f2f2f2]" aria-label="Loading map" />;
  }

  return (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={MAP_DEFAULT_CENTER}
      zoom={MAP_DEFAULT_ZOOM}
      onLoad={handleMapLoad}
      onClick={handleMapClick}
      options={{
        styles: MAP_STYLES,
        backgroundColor: "#f2f2f2",
        disableDefaultUI: true,
        mapTypeControl: true,
        mapTypeControlOptions: {
          style: google.maps.MapTypeControlStyle.HORIZONTAL_BAR,
          position: google.maps.ControlPosition.TOP_LEFT,
        },
        zoomControl: true,
        zoomControlOptions: {
          position: google.maps.ControlPosition.RIGHT_BOTTOM,
        },
        streetViewControl: false,
        fullscreenControl: false,
        clickableIcons: false,
        keyboardShortcuts: true,
        minZoom: 1,
        maxZoom: 18,
      }}
    >
      {MAP_MARKERS.map((marker) => (
        <Marker
          key={marker.id}
          position={marker.position}
          onClick={(e) => {
            e.domEvent.stopPropagation();
            handleMarkerClick(marker.id);
          }}
          /* Default Google red teardrop pin — no custom icon */
        />
      ))}

      {activeMarker && (
        <InfoWindow
          position={activeMarker.position}
          onCloseClick={() => setActiveMarkerId(null)}
          options={{
            pixelOffset: new google.maps.Size(0, -2),
            disableAutoPan: false,
          }}
        >
          <InfoWindowContent />
        </InfoWindow>
      )}
    </GoogleMap>
  );
}
