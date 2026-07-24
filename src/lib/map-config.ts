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
  isHeadquarters?: boolean;
}

/**
 * Red pins matched to reference screenshot layout (L → R):
 * California · London · Paris · Rotterdam · Dubai · Mumbai · Singapore · Manila
 */
export const MAP_MARKERS: MapMarker[] = [
  {
    id: "san-francisco",
    position: { lat: 37.7749, lng: -122.4194 },
    companyName: SITE_CONFIG.name,
    locationLabel: "San Francisco",
  },
  {
    id: "london",
    position: { lat: 51.5131, lng: -0.1195 },
    companyName: SITE_CONFIG.name,
    locationLabel: "London",
    isHeadquarters: true,
  },
  {
    id: "paris",
    position: { lat: 48.8566, lng: 2.3522 },
    companyName: SITE_CONFIG.name,
    locationLabel: "Paris",
  },
  {
    id: "rotterdam",
    position: { lat: 51.9244, lng: 4.4777 },
    companyName: SITE_CONFIG.name,
    locationLabel: "Rotterdam",
  },
  {
    id: "dubai",
    position: { lat: 25.2048, lng: 55.2708 },
    companyName: SITE_CONFIG.name,
    locationLabel: "Dubai",
  },
  {
    id: "mumbai",
    position: { lat: 19.076, lng: 72.8777 },
    companyName: SITE_CONFIG.name,
    locationLabel: "Mumbai",
  },
  {
    id: "singapore",
    position: { lat: 1.3521, lng: 103.8198 },
    companyName: SITE_CONFIG.name,
    locationLabel: "Singapore",
  },
  {
    id: "manila",
    position: { lat: 14.5995, lng: 120.9842 },
    companyName: SITE_CONFIG.name,
    locationLabel: "Manila",
  },
];

export const HQ_MARKER_ID = "london";

export const MAP_INFO_LABEL = SITE_CONFIG.name;

/** World view — scale bar ~5000 km like the reference. */
export const MAP_DEFAULT_CENTER = { lat: 20, lng: 20 };
export const MAP_DEFAULT_ZOOM = 2;
