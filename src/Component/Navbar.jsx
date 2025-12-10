import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    
      <nav className="fixed top-0 left-0 w-full flex justify-between items-center p-6 text-white z-50">
      {/* optional semi-transparent bg to improve contrast on light images */}
      <div className="absolute inset-0 pointer-events-none bg-black/20 backdrop-blur-2xl"></div>

      {/* real content (put above the overlay using z-10) */}
      <div className="relative z-10 max-w-7xl mx-auto w-full flex items-center justify-between">
        {/* Logo */}
        <h1 style={{ fontFamily: "'Great Vibes', cursive" }} className="text-5xl font-medium">
          <span className="inline-block bg-yellow-400 text-black px-3 py-2 rounded">W</span><span className="ml-2 align-middle">anderers</span></h1>

        {/* Menu links */}
        <div className="hidden md:flex gap-6 text-lg">
          <Link to="/" className="hover:underline">Home</Link>
          <Link to="/destination" className="hover:underline">Destinations</Link>
          <Link to="/about" className="hover:underline">About</Link>
          <Link to="/contact" className="hover:underline">Contact</Link>
        </div>

       
      </div>
    </nav>
    
  )
}

export default Navbar
