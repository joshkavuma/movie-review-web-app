import Movies from './Pages/Movies'
import Shows from './Pages/Shows'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/navbar'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <div className="review-web">
        <Navbar />
        <Routes>
          <Route path="/" element={<Movies />} />
          <Route path="/shows" element={<Shows />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App

