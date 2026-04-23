import { MapPin, Compass, Radio } from 'lucide-react'

export default function Radar({ weather }) {
  if (!weather) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-4 text-center fade-in">
        <Radio size={48} className="text-on-surface/30" />
        <p className="font-body text-sm text-on-surface/50 max-w-xs">
          Search for a city first to see the radar map
        </p>
      </div>
    )
  }

  const { lat = 0, lon = 0, city } = weather

  const windyUrl =
    `https://embed.windy.com/embed2.html?lat=${lat}&lon=${lon}` +
    `&detailLat=${lat}&detailLon=${lon}&width=650&height=450` +
    `&zoom=7&level=surface&overlay=rain&product=ecmwf` +
    `&menu=&message=true&marker=true&calendar=now&pressure=` +
    `&type=map&location=coordinates&detail=&metricWind=km%2Fh` +
    `&metricTemp=%C2%B0C&radarRange=-1`

  return (
    <div className="space-y-4 fade-in">
      <div className="flex items-center justify-between px-1">
        <h2 className="font-headline text-xl font-bold">Radar</h2>
        <div className="glass-panel px-3 py-1 rounded-full flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse inline-block" />
          <span className="font-label text-xs text-on-surface/60 uppercase tracking-wider">Live</span>
        </div>
      </div>

      <div className="glass-panel rounded-xl overflow-hidden" style={{ height: 420 }}>
        <iframe
          src={windyUrl}
          title="Weather Radar"
          width="100%"
          height="100%"
          frameBorder="0"
          style={{ border: 'none', display: 'block' }}
          allowFullScreen
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="glass-panel rounded-xl p-4 flex items-center gap-3">
          <MapPin size={20} className="text-blue-500" />
          <div>
            <p className="font-label text-[10px] uppercase tracking-widest text-on-surface/50">Location</p>
            <p className="font-headline font-bold text-sm">{city}</p>
          </div>
        </div>
        <div className="glass-panel rounded-xl p-4 flex items-center gap-3">
          <Compass size={20} className="text-blue-500" />
          <div>
            <p className="font-label text-[10px] uppercase tracking-widest text-on-surface/50">Coordinates</p>
            <p className="font-headline font-bold text-sm">{lat.toFixed(2)}, {lon.toFixed(2)}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
