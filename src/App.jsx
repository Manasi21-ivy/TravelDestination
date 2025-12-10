import React from 'react'
import Navbar from './Component/Navbar'
import Footer from './Component/Footer'
import Home from './Pages/Home'
import AboutUs from './Pages/AboutUs'
import ContactUs from './Pages/ContactUs'
import Destination from './Pages/Destination'
import Layout from './Layout/Layout'
import { BrowserRouter,Routes, Route } from 'react-router-dom'


const App = () => {
  return (
    <>
    <BrowserRouter>
      <Routes>

        {/* LAYOUT WRAPPER (Navbar + Footer on all pages) */}
        <Route path="/" element={<Layout />}>

          {/* Home page */}
          <Route index element={<Home />} />

          {/* Other pages */}
          <Route path="about" element={<AboutUs />} />
          <Route path="contact" element={<ContactUs />} />
          <Route path="destination" element={<Destination />} />

        </Route>
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
