import { useState } from 'react'
import { MapPin, X, PlusCircle } from 'lucide-react'
import { useLocations } from '../hooks/useLocations'

export default function Locations({ currentWeather, onSelectCity }) {
  const { locations, addCity, removeCity } = useLocations(currentWeather)
  const [input, setInput] = useState('')

  const handleAdd = () => {
    addCity(input, (city) => {
      setInput('')
      onSelectCity(city)
    })
  }

  return (
    <div className="space-y-5 fade-in">
      <h2 className="font-headline text-xl font-bold px-1">Saved Locations</h2>

      <div className="flex gap-3">
        <div className="relative flex-1 glass-panel rounded-full overflow-hidden">
          <input
            className="w-full bg-transparent border-none py-3 pl-5 pr-4 text-on-surface placeholder:text-on-surface/50 focus:outline-none text-sm font-body"
            placeholder="Add a city..."
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleAdd()}
          />
        </div>
        <button
          onClick={handleAdd}
          className="glass-panel px-5 py-3 rounded-full hover:bg-white/30 transition-all active:scale-95 flex items-center gap-2 font-headline font-bold text-sm"
        >
          <PlusCircle size={16} />
          Add
        </button>
      </div>

      {locations.length === 0 && (
        <div className="text-center py-12 text-on-surface/40 space-y-2">
          <MapPin size={36} className="mx-auto" />
          <p className="font-body text-sm">No saved locations yet</p>
        </div>
      )}

      <div className="space-y-3">
        {locations.map(loc => (
          <div
            key={loc.city}
            className="glass-panel rounded-xl px-5 py-4 flex items-center justify-between hover:bg-white/30 transition-all cursor-pointer group"
            onClick={() => onSelectCity(loc.city)}
          >
            <div className="flex items-center gap-3">
              {loc.icon
                ? <img src={loc.icon} alt={loc.description} className="w-10 h-10" />
                : <MapPin size={28} className="text-on-surface/30" />
              }
              <div>
                <p className="font-headline font-bold text-base">{loc.city}</p>
                {loc.description && (
                  <p className="font-body text-xs text-on-surface/50">{loc.description}</p>
                )}
              </div>
            </div>
            <div className="flex items-center gap-3">
              {loc.temp !== null && (
                <span className="font-headline font-extrabold text-2xl">{loc.temp}°</span>
              )}
              <button
                onClick={e => { e.stopPropagation(); removeCity(loc.city) }}
                className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:text-red-500 text-on-surface/50"
              >
                <X size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
