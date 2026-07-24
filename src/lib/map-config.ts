import { SITE_CONFIG } from "@/lib/constants";

/**
 * Reference look: pure white land, light grey water (#ececec), soft labels.
 */
export const MAP_STYLES = [
  { elementType: "geometry", stylers: [{ color: "#ffffff" }] },
  { elementType: "labels.icon", stylers: [{ visibility: "off" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#a0a0a0" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#ffffff" }, { weight: 3 }] },
  { featureType: "administrative", elementType: "geometry", stylers: [{ visibility: "off" }] },
  { featureType: "administrative.country", elementType: "geometry.stroke", stylers: [{ visibility: "on" }, { color: "#e8e8e8" }, { weight: 0.5 }] },
  { featureType: "administrative.land_parcel", stylers: [{ visibility: "off" }] },
  { featureType: "administrative.locality", stylers: [{ visibility: "off" }] },
  { featureType: "administrative.neighborhood", stylers: [{ visibility: "off" }] },
  { featureType: "administrative.province", stylers: [{ visibility: "off" }] },
  { featureType: "landscape", elementType: "geometry", stylers: [{ color: "#ffffff" }] },
  { featureType: "landscape.man_made", stylers: [{ visibility: "off" }] },
  { featureType: "landscape.natural", elementType: "geometry", stylers: [{ color: "#ffffff" }] },
  { featureType: "landscape.natural.terrain", elementType: "geometry", stylers: [{ color: "#f4f4f4" }] },
  { featureType: "poi", stylers: [{ visibility: "off" }] },
  { featureType: "road", stylers: [{ visibility: "off" }] },
  { featureType: "transit", stylers: [{ visibility: "off" }] },
  { featureType: "water", elementType: "geometry", stylers: [{ color: "#ececec" }] },
  { featureType: "water", elementType: "labels.text.fill", stylers: [{ color: "#b5b5b5" }] },
];

export interface MapMarker {
  id: string;
  position: { lat: number; lng: number };
  companyName: string;
  locationLabel: string;
  /** When true, marker opens the company info popup on click. */
  isHeadquarters?: boolean;
}

/**
 * Seven decorative red pins — manually placed to match the reference layout.
 * Only the UK marker represents the real headquarters; all others are visual only.
 */
export const MAP_MARKERS: MapMarker[] = [
  {
    id: "west-coast-na",
    position: { lat: 36, lng: -124 },
    companyName: SITE_CONFIG.name,
    locationLabel: "West Coast, North America",
  },
  {
    id: "london",
    position: { lat: 52, lng: -1 },
    companyName: SITE_CONFIG.name,
    locationLabel: "United Kingdom",
    isHeadquarters: true,
  },
  {
    id: "north-west-india",
    position: { lat: 25, lng: 73 },
    companyName: SITE_CONFIG.name,
    locationLabel: "North-West India",
  },
  {
    id: "central-india",
    position: { lat: 22, lng: 78 },
    companyName: SITE_CONFIG.name,
    locationLabel: "Central India",
  },
  {
    id: "east-india",
    position: { lat: 23, lng: 90 },
    companyName: SITE_CONFIG.name,
    locationLabel: "East India / Bangladesh",
  },
  {
    id: "south-east-asia",
    position: { lat: 15, lng: 104 },
    companyName: SITE_CONFIG.name,
    locationLabel: "South-East Asia",
  },
  {
    id: "indonesia",
    position: { lat: -3, lng: 113 },
    companyName: SITE_CONFIG.name,
    locationLabel: "Indonesia",
  },
];

export const HQ_MARKER_ID = "london";

export const HQ_MARKER = MAP_MARKERS.find((m) => m.id === HQ_MARKER_ID)!;

export const DECORATIVE_MARKERS = MAP_MARKERS.filter((m) => m.id !== HQ_MARKER_ID);

export const MAP_INFO_LABEL = SITE_CONFIG.name;

/** World view — matches reference center and ~5000 km scale bar. */
export const MAP_DEFAULT_CENTER = { lat: 20, lng: 35 };
export const MAP_DEFAULT_ZOOM = 2;
