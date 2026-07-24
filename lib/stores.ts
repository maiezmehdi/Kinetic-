import type { Store } from "./types";

export const STORES: Store[] = [
  {
    id: "westfield-downtown",
    name: "Westfield Downtown",
    distanceKm: 1.2,
    hours: "10:00 – 21:00",
    coordinates: { lat: 40.7112, lng: -74.0086 },
  },
  {
    id: "5th-ave",
    name: "5th Ave Flagship",
    distanceKm: 3.4,
    hours: "09:00 – 22:00",
    coordinates: { lat: 40.7549, lng: -73.984 },
  },
  {
    id: "soho",
    name: "Soho",
    distanceKm: 2.1,
    hours: "11:00 – 20:00",
    coordinates: { lat: 40.7233, lng: -74.0011 },
  },
];

export function storeById(id: string): Store | undefined {
  return STORES.find((s) => s.id === id);
}

/** The store the mocked geolocation says the shopper is near. */
export const NEAREST_STORE = STORES[0];
