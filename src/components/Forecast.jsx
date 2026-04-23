import ForecastCard from './ForecastCard'

export default function Forecast({ forecast, tempUnit }) {
  return (
    <section className="space-y-4 fade-in">
      <h2 className="font-headline text-lg font-bold px-2">7-Day Forecast</h2>
      <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide snap-x">
        {forecast.map(day => (
          <ForecastCard key={day.date} day={day} tempUnit={tempUnit} />
        ))}
      </div>
    </section>
  )
}
