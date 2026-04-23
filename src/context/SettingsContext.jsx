import { createContext, useContext, useState } from 'react'

const SettingsContext = createContext(null)

export function SettingsProvider({ children }) {
  // 'C' | 'F'
  const [tempUnit, setTempUnit] = useState('C')
  // 'kph' | 'mph' | 'ms'  (meters per second)
  const [windUnit, setWindUnit] = useState('kph')

  return (
    <SettingsContext.Provider value={{ tempUnit, setTempUnit, windUnit, setWindUnit }}>
      {children}
    </SettingsContext.Provider>
  )
}

export function useSettings() {
  const ctx = useContext(SettingsContext)
  if (!ctx) throw new Error('useSettings must be used within SettingsProvider')
  return ctx
}
