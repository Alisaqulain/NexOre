import { SITE_CONFIG } from "@/lib/constants";

/**
 * Snazzymaps-style ultra-minimal map — pure white land, light grey water,
 * zero labels, borders, or roads. Matches reference site exactly.
 */
export const MAP_STYLES = [
  { elementType: "geometry", stylers: [{ color: "#ffffff" }] },
  { elementType: "labels", stylers: [{ visibility: "off" }] },
  { elementType: "labels.icon", stylers: [{ visibility: "off" }] },
  { elementType: "labels.text.fill", stylers: [{ visibility: "off" }] },
  { elementType: "labels.text.stroke", stylers: [{ visibility: "off" }] },
  { featureType: "administrative", stylers: [{ visibility: "off" }] },
  { featureType: "administrative.country", stylers: [{ visibility: "off" }] },
  { featureType: "administrative.province", stylers: [{ visibility: "off" }] },
  { featureType: "administrative.locality", stylers: [{ visibility: "off" }] },
  { featureType: "landscape", stylers: [{ visibility: "off" }] },
  { featureType: "landscape.man_made", stylers: [{ visibility: "off" }] },
  { featureType: "landscape.natural", stylers: [{ visibility: "off" }] },
  { featureType: "poi", stylers: [{ visibility: "off" }] },
  { featureType: "poi.business", stylers: [{ visibility: "off" }] },
  { featureType: "poi.park", stylers: [{ visibility: "off" }] },
  { featureType: "road", stylers: [{ visibility: "off" }] },
  { featureType: "road.highway", stylers: [{ visibility: "off" }] },
  { featureType: "road.arterial", stylers: [{ visibility: "off" }] },
  { featureType: "road.local", stylers: [{ visibility: "off" }] },
  { featureType: "transit", stylers: [{ visibility: "off" }] },
  { featureType: "water", elementType: "geometry", stylers: [{ color: "#f2f2f2" }] },
  { featureType: "water", elementType: "labels", stylers: [{ visibility: "off" }] },
];

export interface MapMarker {
  id: string;
  position: { lat: number; lng: number };
  isHeadquarters?: boolean;
}

/**
 * Six red markers — positions matched to reference layout:
 * 1× North America, 1× London HQ, 4× Middle East / Asia cluster.
 */
export const MAP_MARKERS: MapMarker[] = [
  { id: "north-america", position: { lat: 40.7128, lng: -74.006 } },
  { id: "london", position: { lat: 51.5131, lng: -0.1195 }, isHeadquarters: true },
  { id: "middle-east", position: { lat: 25.2769, lng: 55.2962 } },
  { id: "india", position: { lat: 19.076, lng: 72.8777 } },
  { id: "southeast-asia", position: { lat: 1.3521, lng: 103.8198 } },
  { id: "east-asia", position: { lat: 14.5995, lng: 120.9842 } },
];

export const HQ_MARKER_ID = "london";

export const MAP_INFO_LABEL = SITE_CONFIG.name;

/** World view — zoom 2 shows ~2000 km scale bar like reference. */
export const MAP_DEFAULT_CENTER = { lat: 25, lng: 15 };
export const MAP_DEFAULT_ZOOM = 2;
