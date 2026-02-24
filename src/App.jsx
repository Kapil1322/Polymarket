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
import Geopolitics from './Pages/Geopolitics/Trending'
import World from './Pages/World/Trending'
import Tech from './Pages/Tech/Trending'
import Culture from './Pages/Culture/Trending'
import ClimateScience from './Pages/ClimateScience/Trending'
import Economy from './Pages/Economy/Trending'
import Elections from './Pages/Elections/Trending'
import Mentions from './Pages/Mentions/Trending'
import Sports from './Pages/Sports/Trending'
import Breaking from './Pages/Breaking/Breaking'
import EventDetails from './Pages/EventDetail/EventDetails';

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
              <Route path='/breaking' element={<Breaking />} />
              <Route path='/new' element={<Newpoly />} />
              <Route path='/crypto' element={<NewCrypto />} />
              <Route path='/finance' element={<Finance />} />
              <Route path='/politics' element={<Politics />} />
              <Route path='/Leaderboard' element={<Leaderboard />} />
              <Route path='/geopolitics' element={<Geopolitics />} />
              <Route path='/world' element={<World />} />
              <Route path='/tech' element={<Tech />} />
              <Route path='/culture' element={<Culture />} />
              <Route path='/climate-science' element={<ClimateScience />} />
              <Route path='/economy' element={<Economy />} />
              <Route path='/election' element={<Elections />} />
              <Route path='/mention' element={<Mentions />} />
              <Route path='/sport' element={<Sports />} />
              <Route path='/event' element={<EventDetails />} />
              {/* <Route path='/breaking' element={<Breaking />} /> */}

          </Routes>
          </BrowserRouter>
    </>
  )
}

export default App
