import type { TrafficZone } from "../types/index.js";

/**
 * Master reference data for Bali (Denpasar & Badung) traffic monitoring zones.
 * Separated from traffic-agent business logic so zones can be replaced
 * by a database collection or spatial grid (H3/S2) without changing algorithms.
 */
export const BALI_ZONES: TrafficZone[] = [
  {
    id: "simpang-siur",
    name: "Simpang Siur / Dewi Ruci",
    lat: -8.7224,
    lng: 115.1825,
    radius: 1.5,
    area: "Kuta / Badung",
    peakHours: [
      [8, 10],
      [16, 19],
    ],
  },
  {
    id: "sunset-road",
    name: "Jl. Sunset Road / Seminyak",
    lat: -8.6989,
    lng: 115.1726,
    radius: 1.8,
    area: "Kuta / Seminyak",
    peakHours: [
      [9, 11],
      [16, 20],
    ],
  },
  {
    id: "canggu-berawa",
    name: "Simpang Canggu / Berawa",
    lat: -8.6519,
    lng: 115.1462,
    radius: 1.6,
    area: "Kuta Utara",
    peakHours: [
      [8, 10],
      [16, 19],
    ],
  },
  {
    id: "renon",
    name: "Bundaran Renon / Puputan",
    lat: -8.6716,
    lng: 115.2339,
    radius: 1.4,
    area: "Denpasar Timur",
    peakHours: [
      [7, 9],
      [16, 18],
    ],
  },
  {
    id: "catur-muka",
    name: "Patung Catur Muka / Puputan",
    lat: -8.6563,
    lng: 115.2166,
    radius: 1.2,
    area: "Denpasar Pusat",
    peakHours: [
      [7, 9],
      [12, 13],
      [17, 19],
    ],
  },
  {
    id: "sanur",
    name: "Simpang Sanur / Bypass Ngurah Rai",
    lat: -8.6768,
    lng: 115.2584,
    radius: 1.5,
    area: "Denpasar Selatan",
    peakHours: [
      [7, 9],
      [16, 19],
    ],
  },
  {
    id: "ubung",
    name: "Terminal Ubung / Gatsu Barat",
    lat: -8.6345,
    lng: 115.1972,
    radius: 1.5,
    area: "Denpasar Utara",
    peakHours: [
      [7, 9],
      [17, 19],
    ],
  },
  {
    id: "teuku-umar",
    name: "Jl. Teuku Umar / Simpang Enam",
    lat: -8.6736,
    lng: 115.2072,
    radius: 1.3,
    area: "Denpasar Barat",
    peakHours: [
      [8, 10],
      [17, 19],
    ],
  },
  {
    id: "jimbaran",
    name: "Simpang Jimbaran / Uluwatu",
    lat: -8.7905,
    lng: 115.1753,
    radius: 1.8,
    area: "Kuta Selatan",
    peakHours: [
      [8, 10],
      [16, 19],
    ],
  },
  {
    id: "tohpati",
    name: "Simpang Tohpati / Bypass IB Mantra",
    lat: -8.6419,
    lng: 115.2496,
    radius: 1.6,
    area: "Denpasar Timur",
    peakHours: [
      [7, 9],
      [16, 18],
    ],
  },
];

export const FLOOD_PRONE_ZONE_IDS = ["simpang-siur", "sanur", "teuku-umar", "tohpati"] as const;
