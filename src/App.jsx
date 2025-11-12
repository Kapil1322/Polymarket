import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from './pages/testHeader';
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
       <BrowserRouter >
        <Routes>
          <Route path="/Header" element={<Header />} />
          </Routes>
          </BrowserRouter>
    </>
  )
}

export default App
