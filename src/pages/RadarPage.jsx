import Radar from '../components/Radar'
import { useDisplayWeather } from '../hooks/useDisplayWeather'

export default function RadarPage() {
  const { weather } = useDisplayWeather()
  return <Radar weather={weather} />
}
