import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import MBA from './pages/MBA'
import BBA from './pages/BBA'
import BCA from './pages/BCA'
import PGDM from './pages/PGDM'
import Placements from './pages/Placements'
import Specializations from './pages/Specializations'
import Alumni from './pages/Alumni'
import Contact from './pages/Contact'

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/mba" element={<MBA />} />
            <Route path="/bba" element={<BBA />} />
            <Route path="/bca" element={<BCA />} />
            <Route path="/pgdm" element={<PGDM />} />
            <Route path="/placements" element={<Placements />} />
            <Route path="/specializations" element={<Specializations />} />
            <Route path="/alumni" element={<Alumni />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App