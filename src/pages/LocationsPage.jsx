import { useNavigate } from 'react-router-dom'
import Locations from '../components/Locations'
import { useDisplayWeather } from '../hooks/useDisplayWeather'
import { useWeatherContext } from '../context/WeatherContext'

export default function LocationsPage() {
  const { weather } = useDisplayWeather()
  const { searchCity } = useWeatherContext()
  const navigate = useNavigate()

  const handleSelectCity = (city) => {
    searchCity(city)
    navigate('/')
  }

  return <Locations currentWeather={weather} onSelectCity={handleSelectCity} />
}
