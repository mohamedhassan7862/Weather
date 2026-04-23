import { X } from 'lucide-react'
import { useSettings } from '../context/SettingsContext'
import { TEMP_UNITS, WIND_UNITS } from '../utils/units'

export default function Settings({ onClose }) {
  const { tempUnit, setTempUnit, windUnit, setWindUnit } = useSettings()

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center" onClick={onClose}>
      <div
        className="w-full max-w-[600px] rounded-t-3xl p-8 space-y-6 shadow-2xl"
        style={{ background: 'rgba(255,255,255,0.40)', backdropFilter: 'blur(30px)' }}
        onClick={e => e.stopPropagation()}
      >
        {/* Handle */}
        <div className="w-12 h-1.5 bg-on-surface/20 rounded-full mx-auto -mt-2 mb-2" />

        <div className="flex items-center justify-between">
          <h2 className="font-headline text-xl font-bold">Settings</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-black/10 transition-colors"
          >
            <X size={20} className="text-on-surface/60" />
          </button>
        </div>

        {/* Temperature */}
        <div className="space-y-3">
          <p className="font-label text-xs uppercase tracking-widest text-on-surface/50">
            Temperature Unit
          </p>
          <div className="flex gap-3">
            {TEMP_UNITS.map(u => (
              <button
                key={u.value}
                onClick={() => setTempUnit(u.value)}
                className={`flex-1 py-3 rounded-xl font-headline font-bold text-lg transition-all ${
                  tempUnit === u.value
                    ? 'bg-blue-600/80 text-white shadow-lg scale-105'
                    : 'bg-white/20 backdrop-blur text-on-surface hover:bg-white/30'
                }`}
              >
                {u.label}
              </button>
            ))}
          </div>
        </div>

        {/* Wind — independent of temp unit */}
        <div className="space-y-3">
          <p className="font-label text-xs uppercase tracking-widest text-on-surface/50">
            Wind Speed Unit
          </p>
          <div className="flex gap-3">
            {WIND_UNITS.map(u => (
              <button
                key={u.value}
                onClick={() => setWindUnit(u.value)}
                className={`flex-1 py-3 rounded-xl font-headline font-bold text-base transition-all ${
                  windUnit === u.value
                    ? 'bg-blue-600/80 text-white shadow-lg scale-105'
                    : 'bg-white/20 backdrop-blur text-on-surface hover:bg-white/30'
                }`}
              >
                {u.label}
              </button>
            ))}
          </div>
          <p className="font-body text-xs text-on-surface/40 pl-1">
            {WIND_UNITS.find(u => u.value === windUnit)?.description}
          </p>
        </div>

        <button
          onClick={onClose}
          className="w-full py-3 rounded-full bg-blue-600/70 text-white font-headline font-bold hover:bg-blue-600/90 transition-all active:scale-95"
        >
          Done
        </button>
      </div>
    </div>
  )
}
