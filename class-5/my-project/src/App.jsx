import React from 'react'
import Home from './pages/Home'
import Navbar from './components/layout/Navbar'
import About from './pages/About'
import Contact from './pages/Contact'
import { Routes, Route } from "react-router-dom";

const App = () => {


  return (
    <div>
    <Navbar/>


   <Routes>

     <Route path="/" element={<Home />} />
     <Route path="/about" element={<About />} />
     <Route path="/contact" element={<Contact />} />
     
   </Routes>
    </div>
  )
}

export default App