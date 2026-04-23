import { useState, useEffect } from 'react'

const STORAGE_KEY = 'atmosphere_locations'

function load() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
  } catch {
    return []
  }
}

function persist(locs) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(locs))
}

export function useLocations(currentWeather) {
  const [locations, setLocations] = useState(load)

  // Auto-upsert current city whenever weather changes
  useEffect(() => {
    if (!currentWeather) return
    const { city, temp, description, icon } = currentWeather
    setLocations(prev => {
      const exists = prev.find(l => l.city.toLowerCase() === city.toLowerCase())
      const entry = { city, temp, description, icon }
      const next = exists
        ? prev.map(l => l.city.toLowerCase() === city.toLowerCase() ? entry : l)
        : [entry, ...prev]
      persist(next)
      return next
    })
  }, [currentWeather])

  const addCity = (cityName, onAdded) => {
    const city = cityName.trim()
    if (!city) return
    if (locations.find(l => l.city.toLowerCase() === city.toLowerCase())) {
      onAdded?.(city)
      return
    }
    const next = [...locations, { city, temp: null, description: null, icon: null }]
    setLocations(next)
    persist(next)
    onAdded?.(city)
  }

  const removeCity = (city) => {
    const next = locations.filter(l => l.city !== city)
    setLocations(next)
    persist(next)
  }

  return { locations, addCity, removeCity }
}
