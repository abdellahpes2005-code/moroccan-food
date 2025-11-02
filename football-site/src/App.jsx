import { BrowserRouter, Route, Routes } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import Home from './pages/Home'
import Results from './pages/Results'
import Standings from './pages/Standings'
import About from './pages/About'
import MatchDetails from './pages/MatchDetails'

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="results" element={<Results />} />
          <Route path="standings" element={<Standings />} />
          <Route path="about" element={<About />} />
          <Route path="matches/:matchId" element={<MatchDetails />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
