import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Join from './pages/Join'

export default function App(){
  return (
    <Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/join' element={<Join/>} />
      <Route path='/join/success' element={<h1 className="p-8 text-3xl font-bold">✅ Registration Successful, Welcome Sudham Navyasri</h1>} />
    </Routes>
  )
}
