"use client";

import { useCallback, useState } from "react";
import { GoogleMap, useJsApiLoader, Marker, InfoWindow } from "@react-google-maps/api";
import {
  MAP_STYLES,
  MAP_MARKERS,
  MAP_DEFAULT_CENTER,
  MAP_DEFAULT_ZOOM,
  type MapMarker,
} from "@/lib/map-config";

const containerStyle = { width: "100%", height: "100%" };

/** Equirectangular projection → % position inside the map frame. */
function latLngToPercent(lat: number, lng: number) {
  const left = ((lng + 180) / 360) * 100;
  const top = ((90 - lat) / 180) * 100;
  return { left: `${left}%`, top: `${top}%` };
}

function InfoPopup({ marker, onClose }: { marker: MapMarker; onClose: () => void }) {
  return (
    <div
      className="absolute z-30 -translate-x-1/2 -translate-y-full pointer-events-auto"
      style={{
        left: latLngToPercent(marker.position.lat, marker.position.lng).left,
        top: latLngToPercent(marker.position.lat, marker.position.lng).top,
        marginTop: -36,
      }}
    >
      <div className="relative bg-white shadow-md border border-gray-200 px-3 py-2 whitespace-nowrap">
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-white border border-gray-300 text-[10px] leading-none text-gray-600"
        >
          ×
        </button>
        <p className="text-[14px] font-normal text-black m-0">{marker.companyName}</p>
        <span className="absolute left-1/2 -bottom-1.5 -translate-x-1/2 w-3 h-3 bg-white border-r border-b border-gray-200 rotate-45" />
      </div>
    </div>
  );
}

function RedPin({ marker, onClick }: { marker: MapMarker; onClick: () => void }) {
  const pos = latLngToPercent(marker.position.lat, marker.position.lng);
  return (
    <button
      type="button"
      title={marker.companyName}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      className="absolute z-20 -translate-x-1/2 -translate-y-full cursor-pointer drop-shadow-md hover:scale-110 transition-transform origin-bottom"
      style={{ left: pos.left, top: pos.top }}
      aria-label={`${marker.companyName} — ${marker.locationLabel}`}
    >
      <svg width="22" height="32" viewBox="0 0 22 32" fill="none" aria-hidden>
        <path
          d="M11 0C4.925 0 0 4.925 0 11c0 8.25 11 21 11 21s11-12.75 11-21C22 4.925 17.075 0 11 0z"
          fill="#EA4335"
        />
        <circle cx="11" cy="11" r="4.5" fill="#B31412" />
      </svg>
    </button>
  );
}

/**
 * Works without a Google API key — same layout as the reference:
 * light world, Map/Satellite, zoom, red pins, company name on click.
 */
function FallbackMap() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [mapType, setMapType] = useState<"map" | "satellite">("map");
  const [zoom, setZoom] = useState(1);

  const active = MAP_MARKERS.find((m) => m.id === activeId) ?? null;

  return (
    <div
      className="relative w-full h-full overflow-hidden select-none bg-[#ececec]"
      onClick={() => setActiveId(null)}
    >
      <div
        className="absolute inset-0 origin-center transition-transform duration-200"
        style={{ transform: `scale(${zoom})` }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/World_map_-_low_resolution.svg/1280px-World_map_-_low_resolution.svg.png"
          alt=""
          className="absolute inset-0 w-full h-full object-cover object-center"
          style={
            mapType === "map"
              ? {
                  /* Near-white continents on light grey ocean */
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
          <RedPin key={marker.id} marker={marker} onClick={() => setActiveId(marker.id)} />
        ))}

        {active && <InfoPopup marker={active} onClose={() => setActiveId(null)} />}
      </div>

      <div className="absolute top-2 left-2 z-40 flex bg-white shadow text-[12px] font-medium overflow-hidden border border-gray-300">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setMapType("map");
          }}
          className={`px-3 py-1.5 ${mapType === "map" ? "bg-white text-black font-bold" : "bg-[#f5f5f5] text-gray-600"}`}
        >
          Map
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setMapType("satellite");
          }}
          className={`px-3 py-1.5 border-l border-gray-300 ${mapType === "satellite" ? "bg-white text-black font-bold" : "bg-[#f5f5f5] text-gray-600"}`}
        >
          Satellite
        </button>
      </div>

      <div className="absolute bottom-8 right-2 z-40 flex flex-col bg-white shadow border border-gray-300 overflow-hidden">
        <button
          type="button"
          aria-label="Zoom in"
          onClick={(e) => {
            e.stopPropagation();
            setZoom((z) => Math.min(2.4, z + 0.25));
          }}
          className="w-8 h-8 text-lg leading-none text-gray-700 hover:bg-gray-50 border-b border-gray-300"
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
          className="w-8 h-8 text-lg leading-none text-gray-700 hover:bg-gray-50"
        >
          −
        </button>
      </div>
    </div>
  );
}

function GoogleInfoContent({ marker }: { marker: MapMarker }) {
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
      {marker.companyName}
    </div>
  );
}

function GoogleMapView({ apiKey }: { apiKey: string }) {
  const [activeMarkerId, setActiveMarkerId] = useState<string | null>(null);

  const { isLoaded, loadError } = useJsApiLoader({
    id: "nexore-google-map",
    googleMapsApiKey: apiKey,
  });

  const activeMarker = MAP_MARKERS.find((m) => m.id === activeMarkerId) ?? null;

  const handleMarkerClick = useCallback((id: string) => {
    setActiveMarkerId(id);
  }, []);

  const handleMapClick = useCallback(() => {
    setActiveMarkerId(null);
  }, []);

  if (loadError) {
    return <FallbackMap />;
  }

  if (!isLoaded) {
    return <div className="w-full h-full bg-[#ececec]" aria-label="Loading map" />;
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
          title={marker.companyName}
          onClick={(e) => {
            e.domEvent.stopPropagation();
            handleMarkerClick(marker.id);
          }}
        />
      ))}

      {activeMarker && (
        <InfoWindow
          position={activeMarker.position}
          onCloseClick={() => setActiveMarkerId(null)}
          options={{
            pixelOffset: new google.maps.Size(0, -35),
            disableAutoPan: false,
            maxWidth: 280,
          }}
        >
          <GoogleInfoContent marker={activeMarker} />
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
