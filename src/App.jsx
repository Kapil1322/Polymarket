import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Trending from './Pages/Trending/Trending'

function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
          <Routes>
              <Route path='/' element={<Trending />} />
          </Routes>
      </BrowserRouter>
  )
}

export default App
