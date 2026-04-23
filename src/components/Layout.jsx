import { useState } from 'react'
import { Outlet, NavLink, useLocation } from 'react-router-dom'
import { CloudSun, Radar, MapPin, Settings as SettingsIcon } from 'lucide-react'
import Settings from '../components/Settings'
import { useDisplayWeather } from '../hooks/useDisplayWeather'
import { getWeatherGradient } from '../utils/helpers'

const NAV_ITEMS = [
  { to: '/',          icon: CloudSun,  label: 'Forecast'  },
  { to: '/radar',     icon: Radar,     label: 'Radar'     },
  { to: '/locations', icon: MapPin,    label: 'Locations' },
]

export default function Layout() {
  const [showSettings, setShowSettings] = useState(false)
  const { rawWeather } = useDisplayWeather()
  const { pathname } = useLocation()

  const gradient = rawWeather
    ? getWeatherGradient(rawWeather.conditionCode, rawWeather.isDay)
    : 'linear-gradient(135deg, #f6d365, #fda085)'

  return (
    <div
      className="text-on-background"
      style={{
        background: gradient,
        backgroundAttachment: 'fixed',
        minHeight: '100vh',
        transition: 'background 1.5s ease',
      }}
    >
      {/* Header */}
      <header className="fixed top-0 left-0 w-full z-50 bg-white/10 backdrop-blur-xl flex justify-between items-center px-6 py-4">
        <span className="text-2xl font-bold font-headline tracking-tight text-slate-900">
          Atmosphere
        </span>
        <button
          onClick={() => setShowSettings(true)}
          className="p-2 rounded-full hover:bg-white/20 transition-all active:scale-95"
          title="Settings"
        >
          <SettingsIcon size={22} className="text-slate-600" />
        </button>
      </header>

      {/* Page content */}
      <main className="pt-24 pb-32 px-4 flex flex-col items-center">
        <div className="w-full max-w-[600px]">
          <Outlet />
        </div>
      </main>

      {/* Bottom nav */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-2 bg-white/20 backdrop-blur-2xl rounded-t-3xl shadow-[0_-12px_40px_rgba(26,26,46,0.06)]">
        {NAV_ITEMS.map(({ to, icon: Icon, label }) => {
          const isActive = pathname === to
          return (
            <NavLink
              key={to}
              to={to}
              className={`flex flex-col items-center justify-center px-6 py-2 rounded-full transition-all duration-200 ${
                isActive
                  ? 'bg-blue-600/20 text-blue-700 scale-105'
                  : 'text-slate-700/70 hover:bg-white/30'
              }`}
            >
              <Icon size={22} />
              <span className="text-[11px] font-medium font-label uppercase tracking-[0.05em] mt-1">
                {label}
              </span>
            </NavLink>
          )
        })}
      </nav>

      {/* Settings overlay */}
      {showSettings && <Settings onClose={() => setShowSettings(false)} />}
    </div>
  )
}
