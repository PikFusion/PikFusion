/** Places where PikFusion has built websites for clients. Latitude and longitude place the markers on the globe. */
export interface Place { name: string; region: string; lat: number; lon: number; home?: boolean; side: 'tl' | 'tr' | 'bl' | 'br' }

export const places: Place[] = [
  { name: 'Bengaluru', region: 'Our base, India', lat: 12.97, lon: 77.59, home: true, side: 'br' },
  { name: 'Hyderabad', region: 'India', lat: 17.39, lon: 78.49, side: 'tr' },
  { name: 'Dubai', region: 'United Arab Emirates', lat: 25.2, lon: 55.27, side: 'tl' },
  { name: 'Switzerland', region: 'Europe', lat: 46.8, lon: 8.23, side: 'br' },
  { name: 'United Kingdom', region: 'Europe', lat: 51.5, lon: -0.12, side: 'tr' },
  { name: 'France', region: 'Europe', lat: 48.86, lon: 2.35, side: 'bl' },
  { name: 'United States', region: 'North America', lat: 39.5, lon: -98.35, side: 'tl' },
  { name: 'New York', region: 'United States', lat: 40.71, lon: -74.01, side: 'tr' },
  { name: 'Mexico', region: 'North America', lat: 19.43, lon: -99.13, side: 'bl' },
  { name: 'Singapore', region: 'Southeast Asia', lat: 1.35, lon: 103.82, side: 'br' },
  { name: 'Australia', region: 'Oceania', lat: -33.87, lon: 151.2, side: 'tr' },
];
