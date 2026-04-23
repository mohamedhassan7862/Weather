import { formatDay } from '../utils/helpers'

export default function ForecastCard({ day, tempUnit }) {
  return (
    <div className="flex-shrink-0 snap-center glass-panel w-[110px] rounded-xl p-4 flex flex-col items-center gap-3 hover:bg-white/30 transition-all">
      <p className="font-body font-medium text-sm">{formatDay(day.date)}</p>
      <img src={day.icon} alt={day.description} className="w-9 h-9" />
      <div className="flex flex-col items-center">
        <span className="font-headline font-bold text-lg">{day.tempMax}°{tempUnit}</span>
        <span className="font-body text-xs opacity-50">{day.tempMin}°{tempUnit}</span>
      </div>
    </div>
  )
}
