/**
 * Ma3 - sample data. Stops, fares and times are unchecked estimates.
 */

import type { Route } from '../types';

/**
 * Sample Routes Data
 */
export const SAMPLE_ROUTES: Route[] = [
  {
    id: 'thika-nairobi',
    name: 'Thika - Nairobi CBD',
    origin: {
      latitude: -1.0333,
      longitude: 37.0693,
      address: 'Thika Town',
      name: 'Thika Stage',
    },
    destination: {
      latitude: -1.2864,
      longitude: 36.8172,
      address: 'Nairobi CBD',
      name: 'Kencom',
    },
    stages: [
      { id: 'thika', name: 'Thika Town', location: { latitude: -1.0333, longitude: 37.0693, address: 'Thika Town' }, order: 1, fareFromOrigin: 0 },
      { id: 'makongeni', name: 'Makongeni', location: { latitude: -1.0667, longitude: 37.0333, address: 'Makongeni' }, order: 2, fareFromOrigin: 30 },
      { id: 'juja', name: 'Juja', location: { latitude: -1.1000, longitude: 37.0167, address: 'Juja Town' }, order: 3, fareFromOrigin: 50 },
      { id: 'ruiru', name: 'Ruiru', location: { latitude: -1.1500, longitude: 36.9667, address: 'Ruiru Town' }, order: 4, fareFromOrigin: 70 },
      { id: 'kahawa', name: 'Kahawa West', location: { latitude: -1.1833, longitude: 36.9333, address: 'Kahawa West' }, order: 5, fareFromOrigin: 90 },
      { id: 'roysambu', name: 'Roysambu', location: { latitude: -1.2167, longitude: 36.8833, address: 'Roysambu' }, order: 6, fareFromOrigin: 100 },
      { id: 'kasarani', name: 'Kasarani', location: { latitude: -1.2333, longitude: 36.8667, address: 'Kasarani' }, order: 7, fareFromOrigin: 110 },
      { id: 'kencom', name: 'Kencom', location: { latitude: -1.2864, longitude: 36.8172, address: 'Nairobi CBD' }, order: 8, fareFromOrigin: 150 },
    ],
    distance: 45,
    estimatedTime: 75,
    baseFare: 150,
    isActive: true,
  },
  {
    id: 'thika-muranga',
    name: "Thika - Murang'a",
    origin: {
      latitude: -1.0333,
      longitude: 37.0693,
      address: 'Thika Town',
      name: 'Thika Stage',
    },
    destination: {
      latitude: -0.7167,
      longitude: 37.1500,
      address: "Murang'a Town",
      name: "Murang'a Stage",
    },
    stages: [
      { id: 'thika-m', name: 'Thika Town', location: { latitude: -1.0333, longitude: 37.0693, address: 'Thika Town' }, order: 1, fareFromOrigin: 0 },
      { id: 'makuyu', name: 'Makuyu', location: { latitude: -0.9167, longitude: 37.1167, address: 'Makuyu' }, order: 2, fareFromOrigin: 80 },
      { id: 'kenol', name: 'Kenol', location: { latitude: -0.8500, longitude: 37.1333, address: 'Kenol' }, order: 3, fareFromOrigin: 120 },
      { id: 'muranga', name: "Murang'a", location: { latitude: -0.7167, longitude: 37.1500, address: "Murang'a Town" }, order: 4, fareFromOrigin: 200 },
    ],
    distance: 55,
    estimatedTime: 90,
    baseFare: 200,
    isActive: true,
  },
  {
    id: 'ruiru-cbd',
    name: 'Ruiru - Nairobi CBD',
    origin: {
      latitude: -1.1500,
      longitude: 36.9667,
      address: 'Ruiru Town',
      name: 'Ruiru Stage',
    },
    destination: {
      latitude: -1.2864,
      longitude: 36.8172,
      address: 'Nairobi CBD',
      name: 'Kencom',
    },
    stages: [
      { id: 'ruiru-r', name: 'Ruiru Town', location: { latitude: -1.1500, longitude: 36.9667, address: 'Ruiru Town' }, order: 1, fareFromOrigin: 0 },
      { id: 'kahawa-r', name: 'Kahawa West', location: { latitude: -1.1833, longitude: 36.9333, address: 'Kahawa West' }, order: 2, fareFromOrigin: 30 },
      { id: 'roysambu-r', name: 'Roysambu', location: { latitude: -1.2167, longitude: 36.8833, address: 'Roysambu' }, order: 3, fareFromOrigin: 50 },
      { id: 'kasarani-r', name: 'Kasarani', location: { latitude: -1.2333, longitude: 36.8667, address: 'Kasarani' }, order: 4, fareFromOrigin: 60 },
      { id: 'kencom-r', name: 'Kencom', location: { latitude: -1.2864, longitude: 36.8172, address: 'Nairobi CBD' }, order: 5, fareFromOrigin: 100 },
    ],
    distance: 25,
    estimatedTime: 45,
    baseFare: 100,
    isActive: true,
  },
];
