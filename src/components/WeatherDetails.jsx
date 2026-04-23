import { Droplets, Wind, Thermometer, Gauge } from 'lucide-react'

export default function WeatherDetails({ weather, tempUnit, windUnit }) {
  const metrics = [
    {
      key: 'humidity',
      icon: <Droplets size={22} />,
      label: 'Humidity',
      value: `${weather.humidity}%`,
    },
    {
      key: 'wind',
      icon: <Wind size={22} />,
      label: 'Wind Speed',
      value: (
        <>{weather.wind} <span className="text-lg font-medium opacity-60">{windUnit}</span></>
      ),
    },
    {
      key: 'feelsLike',
      icon: <Thermometer size={22} />,
      label: 'Feels Like',
      value: `${weather.feelsLike}°${tempUnit}`,
    },
    {
      key: 'pressure',
      icon: <Gauge size={22} />,
      label: 'Pressure',
      value: (
        <>{weather.pressure} <span className="text-lg font-medium opacity-60">hPa</span></>
      ),
    },
  ]

  return (
    <section className="grid grid-cols-2 gap-4 fade-in">
      {metrics.map(({ key, icon, label, value }) => (
        <div
          key={key}
          className="glass-panel rounded-xl p-5 flex flex-col justify-between aspect-square group transition-all hover:bg-white/30"
        >
          <span className="text-on-surface/40 group-hover:text-blue-500 transition-colors">
            {icon}
          </span>
          <div>
            <p className="font-label text-[11px] font-medium text-slate-600 uppercase tracking-widest mb-1">
              {label}
            </p>
            <p className="font-headline text-3xl font-bold text-on-surface">{value}</p>
          </div>
        </div>
      ))}
    </section>
  )
}
