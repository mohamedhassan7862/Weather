import { AlertTriangle } from 'lucide-react'
import SearchBar from '../components/SearchBar'
import CurrentWeather from '../components/CurrentWeather'
import WeatherDetails from '../components/WeatherDetails'
import Forecast from '../components/Forecast'
import Loader from '../components/Loader'
import { useDisplayWeather } from '../hooks/useDisplayWeather'

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-4 text-center">
      {/* cloud + search inline SVG — no Material Symbols dependency */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="52" height="52"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-on-surface/30"
      >
        <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
        <circle cx="11" cy="9" r="2.5" />
        <path d="m13 11.5 1.5 1.5" />
      </svg>
      <p className="font-body text-sm text-on-surface/50 max-w-xs">
        Search for a city or use your location to see the current weather
      </p>
    </div>
  )
}

export default function ForecastPage() {
  const {
    weather,
    forecast,
    isLoading,
    error,
    searchCity,
    getLocation,
    tempUnit,
    windUnit,
  } = useDisplayWeather()

  return (
    <div className="space-y-8">
      <SearchBar onSearch={searchCity} onLocate={getLocation} isLoading={isLoading} />

      {isLoading && <Loader />}

      {error && !isLoading && (
        <div className="glass-panel rounded-xl px-5 py-4 flex items-center gap-3">
          <AlertTriangle size={20} className="text-red-500 shrink-0" />
          <p className="font-body text-sm text-on-surface">{error}</p>
        </div>
      )}

      {!isLoading && weather && (
        <>
          <CurrentWeather weather={weather} tempUnit={tempUnit} />
          <WeatherDetails weather={weather} tempUnit={tempUnit} windUnit={windUnit} />
          <Forecast forecast={forecast} tempUnit={tempUnit} />
        </>
      )}

      {!isLoading && !weather && !error && <EmptyState />}
    </div>
  )
}
