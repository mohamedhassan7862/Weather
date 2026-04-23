/**
 * Temperature conversion
 * @param {number} celsius
 * @param {'C'|'F'} unit
 */
export function convertTemp(celsius, unit) {
  if (unit === 'F') return Math.round(celsius * 9 / 5 + 32)
  return celsius
}

/**
 * Wind conversion from kph (stored internally always as kph)
 * @param {number} kph
 * @param {'kph'|'mph'|'ms'} unit
 */
export function convertWind(kph, unit) {
  if (unit === 'mph') return Math.round(kph * 0.621371)
  if (unit === 'ms') return Math.round(kph / 3.6)
  return kph
}

export const TEMP_UNITS = [
  { value: 'C', label: '°C', description: 'Celsius' },
  { value: 'F', label: '°F', description: 'Fahrenheit' },
]

export const WIND_UNITS = [
  { value: 'kph', label: 'kph', description: 'Kilometers per hour' },
  { value: 'mph', label: 'mph', description: 'Miles per hour' },
  { value: 'ms', label: 'm/s', description: 'Meters per second' },
]
