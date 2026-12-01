import Movies from './Pages/Movies'
import { AuthProvider } from './context/AuthContext'
import Shows from './Pages/Shows'
import Details from './Pages/details'
import Auth from './Pages/Auth'
import { useState } from 'react'  
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/navbar'
import './App.css'

function App() {
  const [ isSignUp, setIsSignUp ] = useState(false)

  return (
    <AuthProvider>
    <BrowserRouter>
      <div className="review-web">
        <Navbar setIsSignUp={setIsSignUp}/>
        <Routes>
          <Route path="/" element={<Movies />} />
          <Route path="/shows" element={<Shows />} />
          <Route path="/shows/details/:id" element={<Details type="show" />} />
          <Route path="/details/:id" element={<Details />} />
          <Route path="/Auth" element={<Auth isSignUp={isSignUp} />} />
        </Routes>
      </div>
    </BrowserRouter>
    </AuthProvider>
  )
}

export default App
