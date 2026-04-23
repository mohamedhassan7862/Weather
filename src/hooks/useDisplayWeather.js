import { useWeatherContext } from '../context/WeatherContext'
import { useSettings } from '../context/SettingsContext'
import { convertTemp, convertWind } from '../utils/units'

/**
 * Returns weather and forecast already converted to the user's chosen units,
 * plus unit labels for display. All conversion logic lives in utils/units.js.
 */
export function useDisplayWeather() {
  const { weather, forecast, isLoading, error, searchCity, getLocation, hasQuery } = useWeatherContext()
  const { tempUnit, windUnit } = useSettings()

  const displayWeather = weather
    ? {
        ...weather,
        temp: convertTemp(weather.temp, tempUnit),
        feelsLike: convertTemp(weather.feelsLike, tempUnit),
        wind: convertWind(weather.wind, windUnit),
      }
    : null

  const displayForecast = forecast
    ? forecast.map(d => ({
        ...d,
        tempMax: convertTemp(d.tempMax, tempUnit),
        tempMin: convertTemp(d.tempMin, tempUnit),
      }))
    : null

  return {
    weather: displayWeather,
    rawWeather: weather,
    forecast: displayForecast,
    isLoading,
    error,
    searchCity,
    getLocation,
    hasQuery,
    tempUnit,
    windUnit,
  }
}
