import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Home from './components/Home/Home'
import PortfolioDetail from './components/PortfolioDetail/PortfolioDetail'
import PresidentDashboard from './components/PresidentDashboard/PresidentDashboard'
import PresidentLogin from './components/PresidentLogin/PresidentLogin'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/portfolio/:id" element={<PortfolioDetail />} />
        <Route path="/president" element={<PresidentDashboard />} />
        <Route path="/president/login" element={<PresidentLogin />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
