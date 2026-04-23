export function extractCurrentWeather(data) {
  return {
    city: data.location.name,
    country: data.location.country,
    localtime: data.location.localtime,
    temp: Math.round(data.current.temp_c),
    feelsLike: Math.round(data.current.feelslike_c),
    humidity: data.current.humidity,
    wind: Math.round(data.current.wind_kph),
    pressure: data.current.pressure_mb,
    description: data.current.condition.text,
    icon: 'https:' + data.current.condition.icon,
    isDay: data.current.is_day,
    conditionCode: data.current.condition.code,
    lat: data.location.lat,
    lon: data.location.lon,
  }
}

export function extractForecast(data) {
  return data.forecast.forecastday.map(day => ({
    date: day.date,
    icon: 'https:' + day.day.condition.icon,
    tempMax: Math.round(day.day.maxtemp_c),
    tempMin: Math.round(day.day.mintemp_c),
    description: day.day.condition.text,
  }))
}

export function getWeatherGradient(conditionCode, isDay) {
  if (!isDay) return 'linear-gradient(135deg, #0f2027, #203a43, #2c5364)'

  // Sunny / Clear
  if ([1000].includes(conditionCode)) {
    return 'linear-gradient(135deg, #f6d365, #fda085)'
  }
  // Partly cloudy
  if ([1003].includes(conditionCode)) {
    return 'linear-gradient(135deg, #f7971e, #ffd200)'
  }
  // Cloudy / Overcast
  if ([1006, 1009].includes(conditionCode)) {
    return 'linear-gradient(135deg, #bdc3c7, #2c3e50)'
  }
  // Rain / Drizzle
  if (conditionCode >= 1150 && conditionCode <= 1201) {
    return 'linear-gradient(135deg, #667eea, #764ba2)'
  }
  // Heavy rain
  if (conditionCode >= 1240 && conditionCode <= 1246) {
    return 'linear-gradient(135deg, #4b6cb7, #182848)'
  }
  // Snow
  if (conditionCode >= 1210 && conditionCode <= 1237) {
    return 'linear-gradient(135deg, #e0eafc, #cfdef3)'
  }
  // Thunder
  if (conditionCode >= 1270 && conditionCode <= 1282) {
    return 'linear-gradient(135deg, #373b44, #4286f4)'
  }
  // Fog / Mist
  if ([1030, 1135, 1147].includes(conditionCode)) {
    return 'linear-gradient(135deg, #bdc3c7, #2c3e50)'
  }

  return 'linear-gradient(135deg, #f6d365, #fda085)'
}

export function formatDay(dateStr) {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  const d = new Date(dateStr + 'T00:00:00')
  return days[d.getDay()]
}

export function formatLocaltime(localtime) {
  if (!localtime) return ''
  const d = new Date(localtime)
  return d.toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long' })
}
