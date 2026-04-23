import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import ForecastPage from './pages/ForecastPage'
import RadarPage from './pages/RadarPage'
import LocationsPage from './pages/LocationsPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<ForecastPage />} />
          <Route path="radar" element={<RadarPage />} />
          <Route path="locations" element={<LocationsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
