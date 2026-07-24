"use client";

import { useCallback, useState } from "react";
import { GoogleMap, useJsApiLoader, Marker, InfoWindow } from "@react-google-maps/api";
import {
  MAP_STYLES,
  MAP_MARKERS,
  MAP_DEFAULT_CENTER,
  MAP_DEFAULT_ZOOM,
  MAP_INFO_LABEL,
  type MapMarker,
} from "@/lib/map-config";

const containerStyle = { width: "100%", height: "100%" };

/** Google Maps default red pin color. */
const RED_PIN_FILL = "#EA4335";
const RED_PIN_DOT = "#B31412";

function RedPinSvg({ size = 22 }: { size?: number }) {
  const height = Math.round(size * (32 / 22));
  return (
    <svg width={size} height={height} viewBox="0 0 22 32" fill="none" aria-hidden>
      <path
        d="M11 0C4.925 0 0 4.925 0 11c0 8.25 11 21 11 21s11-12.75 11-21C22 4.925 17.075 0 11 0z"
        fill={RED_PIN_FILL}
      />
      <circle cx="11" cy="11" r="4.5" fill={RED_PIN_DOT} />
    </svg>
  );
}

/** Equirectangular projection → % position inside the map frame. */
function latLngToPercent(lat: number, lng: number) {
  const left = ((lng + 180) / 360) * 100;
  const top = ((90 - lat) / 180) * 100;
  return { left: `${left}%`, top: `${top}%` };
}

function CompanyInfoContent({ onClose }: { onClose: () => void }) {
  return (
    <div className="relative min-w-[160px] rounded-md bg-white px-4 py-3 text-center shadow-md">
      <button
        type="button"
        aria-label="Close"
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full border border-gray-300 bg-white text-[11px] leading-none text-gray-600 hover:bg-gray-50"
      >
        ×
      </button>
      <p className="m-0 text-[14px] font-normal leading-snug text-black">{MAP_INFO_LABEL}</p>
    </div>
  );
}

function InfoPopup({ marker, onClose }: { marker: MapMarker; onClose: () => void }) {
  return (
    <div
      className="pointer-events-auto absolute z-30 -translate-x-1/2 -translate-y-full"
      style={{
        left: latLngToPercent(marker.position.lat, marker.position.lng).left,
        top: latLngToPercent(marker.position.lat, marker.position.lng).top,
        marginTop: -36,
      }}
    >
      <div className="relative">
        <CompanyInfoContent onClose={onClose} />
        <span className="absolute left-1/2 -bottom-1.5 h-3 w-3 -translate-x-1/2 rotate-45 border-b border-r border-gray-200 bg-white" />
      </div>
    </div>
  );
}

function RedPin({ marker, onClick }: { marker: MapMarker; onClick: () => void }) {
  const pos = latLngToPercent(marker.position.lat, marker.position.lng);
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      className="absolute z-20 -translate-x-1/2 -translate-y-full cursor-pointer drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)] transition-transform origin-bottom hover:scale-110"
      style={{ left: pos.left, top: pos.top }}
      aria-label={`${MAP_INFO_LABEL} — ${marker.locationLabel}`}
    >
      <RedPinSvg />
    </button>
  );
}

/**
 * Works without a Google API key — same layout as the reference:
 * light world, Map/Satellite, zoom, red pins, shared info popup on marker click.
 */
function FallbackMap() {
  const [activeMarkerId, setActiveMarkerId] = useState<string | null>(null);
  const [mapType, setMapType] = useState<"map" | "satellite">("map");
  const [zoom, setZoom] = useState(1);

  const activeMarker = MAP_MARKERS.find((m) => m.id === activeMarkerId) ?? null;

  return (
    <div
      className="relative h-full w-full select-none overflow-hidden bg-[#ececec]"
      onClick={() => setActiveMarkerId(null)}
    >
      <div
        className="absolute inset-0 origin-center transition-transform duration-200"
        style={{ transform: `scale(${zoom})` }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/World_map_-_low_resolution.svg/1280px-World_map_-_low_resolution.svg.png"
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-center"
          style={
            mapType === "map"
              ? {
                  filter: "grayscale(1) contrast(0.45) brightness(1.9) saturate(0)",
                }
              : {
                  filter: "brightness(0.5) contrast(1.15) saturate(0.35)",
                }
          }
          draggable={false}
        />
        {mapType === "map" && (
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse at center, transparent 40%, rgba(236,236,236,0.45) 100%)",
            }}
          />
        )}

        {MAP_MARKERS.map((marker) => (
          <RedPin key={marker.id} marker={marker} onClick={() => setActiveMarkerId(marker.id)} />
        ))}

        {activeMarker && (
          <InfoPopup marker={activeMarker} onClose={() => setActiveMarkerId(null)} />
        )}
      </div>

      <div className="absolute left-2 top-2 z-40 flex overflow-hidden border border-gray-300 bg-white text-[12px] font-medium shadow">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setMapType("map");
          }}
          className={`px-3 py-1.5 ${mapType === "map" ? "bg-white font-bold text-black" : "bg-[#f5f5f5] text-gray-600"}`}
        >
          Map
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setMapType("satellite");
          }}
          className={`border-l border-gray-300 px-3 py-1.5 ${mapType === "satellite" ? "bg-white font-bold text-black" : "bg-[#f5f5f5] text-gray-600"}`}
        >
          Satellite
        </button>
      </div>

      <div className="absolute bottom-8 right-2 z-40 flex flex-col overflow-hidden border border-gray-300 bg-white shadow">
        <button
          type="button"
          aria-label="Zoom in"
          onClick={(e) => {
            e.stopPropagation();
            setZoom((z) => Math.min(2.4, z + 0.25));
          }}
          className="h-8 w-8 border-b border-gray-300 text-lg leading-none text-gray-700 hover:bg-gray-50"
        >
          +
        </button>
        <button
          type="button"
          aria-label="Zoom out"
          onClick={(e) => {
            e.stopPropagation();
            setZoom((z) => Math.max(1, z - 0.25));
          }}
          className="h-8 w-8 text-lg leading-none text-gray-700 hover:bg-gray-50"
        >
          −
        </button>
      </div>
    </div>
  );
}

function GoogleInfoContent({ onClose }: { onClose: () => void }) {
  return (
    <CompanyInfoContent onClose={onClose} />
  );
}

function GoogleMapView({ apiKey }: { apiKey: string }) {
  const [activeMarkerId, setActiveMarkerId] = useState<string | null>(null);

  const { isLoaded, loadError } = useJsApiLoader({
    id: "nexore-google-map",
    googleMapsApiKey: apiKey,
  });

  const activeMarker = MAP_MARKERS.find((m) => m.id === activeMarkerId) ?? null;

  const handleMarkerClick = useCallback((markerId: string, e: google.maps.MapMouseEvent) => {
    e.domEvent?.stopPropagation();
    setActiveMarkerId(markerId);
  }, []);

  const handleMapClick = useCallback(() => {
    setActiveMarkerId(null);
  }, []);

  const handleCloseInfo = useCallback(() => {
    setActiveMarkerId(null);
  }, []);

  if (loadError) {
    return <FallbackMap />;
  }

  if (!isLoaded) {
    return <div className="h-full w-full bg-[#ececec]" aria-label="Loading map" />;
  }

  return (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={MAP_DEFAULT_CENTER}
      zoom={MAP_DEFAULT_ZOOM}
      onClick={handleMapClick}
      options={{
        styles: MAP_STYLES,
        backgroundColor: "#ececec",
        disableDefaultUI: true,
        mapTypeControl: true,
        mapTypeControlOptions: {
          style: google.maps.MapTypeControlStyle.HORIZONTAL_BAR,
          position: google.maps.ControlPosition.TOP_LEFT,
          mapTypeIds: [google.maps.MapTypeId.ROADMAP, google.maps.MapTypeId.SATELLITE],
        },
        zoomControl: true,
        zoomControlOptions: {
          position: google.maps.ControlPosition.RIGHT_BOTTOM,
        },
        scaleControl: true,
        streetViewControl: false,
        fullscreenControl: false,
        clickableIcons: false,
        keyboardShortcuts: true,
        gestureHandling: "greedy",
        scrollwheel: true,
        minZoom: 1,
        maxZoom: 18,
      }}
    >
      {MAP_MARKERS.map((marker) => (
        <Marker
          key={marker.id}
          position={marker.position}
          clickable
          cursor="pointer"
          onClick={(e) => handleMarkerClick(marker.id, e)}
        />
      ))}

      {activeMarker && (
        <InfoWindow
          position={activeMarker.position}
          onCloseClick={handleCloseInfo}
          options={{
            pixelOffset: new google.maps.Size(0, -42),
            disableAutoPan: false,
            maxWidth: 320,
            headerDisabled: true,
          }}
        >
          <GoogleInfoContent onClose={handleCloseInfo} />
        </InfoWindow>
      )}
    </GoogleMap>
  );
}

export function GlobalMap() {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ?? "";
  const hasKey = Boolean(apiKey && apiKey !== "your_api_key_here");

  if (!hasKey) {
    return <FallbackMap />;
  }

  return <GoogleMapView apiKey={apiKey} />;
}
