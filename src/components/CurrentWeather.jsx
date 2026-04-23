import { formatLocaltime } from '../utils/helpers'

export default function CurrentWeather({ weather, tempUnit }) {
  return (
    <section className="glass-panel rounded-xl p-10 flex flex-col items-center text-center relative overflow-hidden shadow-[0_12px_40px_rgba(26,26,46,0.06)] fade-in">
      <div className="absolute -top-12 -right-12 w-48 h-48 bg-white/20 rounded-full blur-3xl pointer-events-none" />
      <h1 className="font-headline text-2xl font-bold tracking-tight mb-1 opacity-90">{weather.city}</h1>
      <p className="font-label text-xs uppercase tracking-[0.15em] opacity-60 mb-8">
        {formatLocaltime(weather.localtime)}
      </p>
      <div className="flex flex-col items-center mb-6">
        <img src={weather.icon} alt={weather.description} className="w-20 h-20 drop-shadow-sm mb-2" />
        <span className="font-headline text-[100px] leading-none font-extrabold tracking-tighter text-on-surface">
          {weather.temp}°{tempUnit}
        </span>
      </div>
      <div className="bg-white/30 backdrop-blur-md px-6 py-2 rounded-full">
        <span className="font-body font-semibold text-lg text-on-surface/80">{weather.description}</span>
      </div>
    </section>
  )
}
