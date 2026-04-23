const API_KEY = import.meta.env.VITE_WEATHER_API_KEY
const BASE_URL = 'https://api.weatherapi.com/v1'

async function handleResponse(res) {
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    const msg = err?.error?.code === 1006
      ? 'City not found. Please try another.'
      : err?.error?.code === 2006 || err?.error?.code === 2007
      ? 'Invalid API key'
      : 'Unable to fetch weather. Please try again.'
    throw new Error(msg)
  }
  return res.json()
}

export async function fetchWeatherByCity(city) {
  const res = await fetch(
    `${BASE_URL}/forecast.json?key=${API_KEY}&q=${encodeURIComponent(city)}&days=7&aqi=no&alerts=no`
  )
  return handleResponse(res)
}

export async function fetchWeatherByCoords(lat, lon) {
  const res = await fetch(
    `${BASE_URL}/forecast.json?key=${API_KEY}&q=${lat},${lon}&days=7&aqi=no&alerts=no`
  )
  return handleResponse(res)
}
