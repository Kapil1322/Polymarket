import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from './pages/testHeader';
import Trending from './Pages/Trending/Trending'
import Newpoly from './Pages/Newpoly/Trending'
import NewCrypto from './Pages/Crypto/Trending'
import Finance from './Pages/Finance/Trending'
import Politics from './Pages/Politics/Trending'
import Leaderboard from "./pages/leaderboard/leaderboard"
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
       <BrowserRouter >
       <ToastContainer/>
        <Routes>
          <Route path="/Header" element={<Header />} />
              <Route path='/' element={<Trending />} />
              <Route path='/new' element={<Newpoly />} />
              <Route path='/crypto' element={<NewCrypto />} />
              <Route path='/finance' element={<Finance />} />
              <Route path='/politics' element={<Politics />} />
              <Route path='/Leaderboard' element={<Leaderboard />} />

          </Routes>
          </BrowserRouter>
    </>
  )
}

export default App
