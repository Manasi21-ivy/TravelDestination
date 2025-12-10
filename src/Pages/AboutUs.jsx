import React from 'react'

const AboutUs = () => {
  return (
    <div className="min-h-screen bg-white mt-30">

      {/* Page container */}
      <div className="max-w-6xl mx-auto px-6 py-16">

        {/* Heading */}
        <h1 className="text-4xl font-bold mb-6 text-gray-900">About Us</h1>

        {/* SECTION 1 — IMAGE LEFT + TEXT RIGHT */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center mb-20">
          
          {/* Left Image */}
          <img 
            src="/about1.jpg"
            alt="Travel"
            className="w-full h-[350px] object-cover rounded-lg shadow-md"
          />

          {/* Right Text */}
          <div>
            <h2 className="text-2xl font-semibold mb-4">Who We Are</h2>
            <p className="text-gray-600 leading-relaxed">
              We are a group of passionate travelers, photographers, and creators 
              dedicated to bringing you the best travel stories and guides. From 
              peaceful landscapes to vibrant cityscapes, we capture the essence 
              of every place we explore.
            </p>
          </div>
        </div>

        {/* SECTION 2 — TEXT LEFT + IMAGE RIGHT */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center mb-20">

          {/* Left Text */}
          <div>
            <h2 className="text-2xl font-semibold mb-4">What We Do</h2>
            <p className="text-gray-600 leading-relaxed">
              We help travelers discover new destinations with inspiration, 
              resources, and tips. Whether you're interested in adventure trips, 
              wildlife expeditions, cultural tours, or scenic escapes—we provide 
              authentic recommendations that make your journey easier.
            </p>
          </div>

          {/* Right Image */}
          <img 
            src="/about2.jpg"
            alt="Adventure"
            className="w-full h-[350px] object-cover rounded-lg shadow-md"
          />
        </div>

        {/* SECTION 3 — FULL-WIDTH IMAGE + TEXT OVERLAY (optional) */}
        <div className="relative mb-20">
          <img 
            src="/about3.jpg"
            alt="Landscape"
            className="w-full h-[400px] object-cover rounded-lg shadow-md"
          />
          
          <div className="absolute inset-0 bg-black/40 rounded-lg flex items-center justify-center">
            <h3 className="text-3xl md:text-4xl text-white font-semibold drop-shadow-lg">
              "Travel to feel alive"
            </h3>
          </div>
        </div>

      </div>
    </div>
  )
}

export default AboutUs
