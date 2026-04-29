import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { App as KonstaApp } from 'konsta/react'
import { HomePage } from './pages/HomePage'

export function App() {
  return (
    <KonstaApp theme="ios" safeAreas>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
        </Routes>
      </BrowserRouter>
    </KonstaApp>
  )
}
