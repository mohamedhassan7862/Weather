import { createContext, useContext, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { fetchWeatherByCity, fetchWeatherByCoords } from '../services/weatherApi'
import { extractCurrentWeather, extractForecast } from '../utils/helpers'

const WeatherContext = createContext(null)

export function WeatherProvider({ children }) {
  const [city, setCity] = useState('')
  const [coords, setCoords] = useState(null)
  const [geoError, setGeoError] = useState(null)

  const { data, isLoading, error } = useQuery({
    queryKey: ['weather', city || coords],
    queryFn: () => {
      if (city) return fetchWeatherByCity(city)
      if (coords) return fetchWeatherByCoords(coords.lat, coords.lon)
    },
    enabled: !!city || !!coords,
  })

  const weather = data ? extractCurrentWeather(data) : null
  const forecast = data ? extractForecast(data) : null

  const searchCity = (q) => {
    setGeoError(null)
    setCoords(null)
    setCity(q.trim())
  }

  const getLocation = () => {
    setGeoError(null)
    if (!navigator.geolocation) {
      setGeoError('Geolocation not supported by your browser.')
      return
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCity('')
        setCoords({ lat: pos.coords.latitude, lon: pos.coords.longitude })
      },
      () => setGeoError('Location access denied. Please search manually.')
    )
  }

  return (
    <WeatherContext.Provider value={{
      weather,
      forecast,
      isLoading,
      error: error?.message || geoError || null,
      searchCity,
      getLocation,
      hasQuery: !!city || !!coords,
    }}>
      {children}
    </WeatherContext.Provider>
  )
}

export function useWeatherContext() {
  const ctx = useContext(WeatherContext)
  if (!ctx) throw new Error('useWeatherContext must be used within WeatherProvider')
  return ctx
}
