import React from 'react'
import Navbar from '../Component/Navbar'
import { FaStar, FaMapMarkerAlt, FaPlay } from "react-icons/fa";


const Home = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <div
        className="pt-20 h-[80vh] bg-cover bg-center"
        style={{ backgroundImage: "url('/Travel.jpg')" }}
      >
        {/* dark overlay inside hero (it will be under the fixed navbar because navbar is fixed + high z) */}
        <div className="h-full w-full bg-black/30 flex items-center justify-center">
          <h1 style={{ fontFamily: "'Cinzel', cursive" }}className="text-6xl font-semibold text-white drop-shadow-xl px-4 text-center">
            Your Journey Begins
          </h1>
        </div>
      </div>

<section
  className="w-full bg-cover bg-center py-20"
  style={{
    backgroundImage: "url('/back2.jpg')",
    backgroundRepeat: "no-repeat",
    backgroundSize: "cover",
  }}>
  
  <div className="max-w-7xl mx-auto px-6">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

      
      <div>
        <img
          src="/Monk.jpg"
          alt="travel-feature"
          className="w-full h-auto rounded-xl shadow-xl object-cover"
        />
      </div>

      
      <div>
        <h2 className="text-3xl md:text-5xl font-serif font-bold leading-tight mb-6">
          A Simply Perfect Place <br /> To Get Lost
        </h2>

        <p className="text-gray-600 max-w-xl mb-8">
          Treat yourself with a journey to your inner self. Visit mystique places 
          and start your spiritual adventure. We promise you'll enjoy every step.
        </p>

        <button className="bg-yellow-400 text-black font-semibold px-6 py-3 rounded shadow hover:brightness-95 transition">
          SEE MORE
        </button>
      </div>
    </div>
  </div>
  <section className="py-20 pt-40">
  <div className="max-w-7xl mx-auto px-6">
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start justify-items-center">

      {/* Card 1 */}
      <div className="w-full max-w-xs bg-white rounded-xl overflow-hidden shadow-md transform transition-all duration-300 ease-out hover:-translate-y-3 hover:shadow-2xl">
        <div className="h-72 overflow-hidden">
          <img src="/card1.jpg" alt="Ultimate Thailand" className="w-full h-full rounded object-cover transition-transform duration-500 ease-out group-hover:scale-105" />
        </div>
        <div className="p-4">
          <div className="text-sm text-yellow-500 italic">fun</div>
          <h3 className="text-lg font-semibold mt-1">Ultimate Thailand</h3>
          <div className="text-gray-600 mt-2">$1350</div>
        </div>
      </div>

      {/* Card 2 */}
      <div className="w-full max-w-xs bg-white rounded-xl overflow-hidden shadow-md transform transition-all duration-300 ease-out hover:-translate-y-3 hover:shadow-2xl">
        <div className="h-72 overflow-hidden">
          <img src="/card2.jpg" alt="Discover India" className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105" />
        </div>
        <div className="p-4">
          <div className="text-sm text-yellow-500 italic">discover</div>
          <h3 className="text-lg font-semibold mt-1">Discover India</h3>
          <div className="text-gray-600 mt-2">$2650</div>
        </div>
      </div>

      {/* Card 3 */}
      <div className="w-full max-w-xs bg-white rounded-xl overflow-hidden shadow-md transform transition-all duration-300 ease-out hover:-translate-y-3 hover:shadow-2xl">
        <div className="h-72 overflow-hidden">
          <img src="/card3.jpg" alt="Forest Adventure" className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105" />
        </div>
        <div className="p-4">
          <div className="text-sm text-yellow-500 italic">adventure</div>
          <h3 className="text-lg font-semibold mt-1">Forest Adventure</h3>
          <div className="text-gray-600 mt-2">$1350</div>
        </div>
      </div>

    </div>
  </div>
</section>
</section>

<section className="w-full bg-cover bg-center py-20"
  style={{
    backgroundImage: "url('/back2.jpg')",
    backgroundRepeat: "no-repeat",
    backgroundSize: "cover",
  }}>

  <div className="max-w-5xl mx-auto px-6 text-center mb-10">
    <h2 className="text-4xl md:text-5xl font-serif font-bold text-yellow-400">
      Go Exotic Places
    </h2>

    <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
      When it comes to exploring exotic places, the choices are numerous.
      Whether you like peaceful destinations or vibrant landscapes,
      we have offers for you.
    </p>
  </div>

 
  <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6 lg:grid-rows-[380px_230px]">

    {/* BIG IMAGE (left top, spans 2 columns) */}
    <div className="relative md:col-span-2 rounded-lg overflow-hidden shadow-md">
      <img src="/africa.jpg" className="w-full h-full object-cover" />
      <div className="absolute left-6 bottom-6 text-white">
        <h3 className="text-yellow-400 italic font-bold drop-shadow">Africa</h3>
      </div>
    </div>

    {/* TALL RIGHT IMAGE (spans 2 rows) */}
    <div className="relative md:row-span-2 rounded-lg overflow-hidden shadow-md">
      <img src="/india.jpg" className="w-full h-full object-cover" />
      <div className="absolute left-6 bottom-6 text-white">
        <h3 className="text-yellow-400 italic font-bold drop-shadow">India</h3>
      </div>
    </div>

    {/* SMALL IMAGE 1 */}
    <div className="relative rounded-lg overflow-hidden shadow-md">
      <img src="/thai.jpg" className="w-full h-full object-cover" />
      <div className="absolute left-4 bottom-4 text-white">
        <p className="text-yellow-400 italic text-lg font-semibold">Thailand</p>
      </div>
    </div>

    {/* SMALL IMAGE 2 */}
    <div className="relative rounded-lg overflow-hidden shadow-md">
      <img src="/china.jpg" className="w-full h-full object-cover" />
      <div className="absolute left-4 bottom-4 text-white">
        <p className="text-yellow-400 italic text-lg font-semibold">China</p>
      </div>
    </div>

  </div>
</section>
<section
  className="w-full bg-fixed bg-cover bg-center py-24"
  style={{ backgroundImage: "url('/Leaf2.jpg')" }}
>
  {/* Text */}
  <div className="text-center text-white max-w-3xl mx-auto px-4">
    <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
      Choose Tour
    </h2>

    <p className="text-gray-200 mb-10">
      Find your next travel adventure and make it memorable. Explore wildlife,
      enjoy seaside or book a cruise tour. Check out our popular destinations.
    </p>
  </div>
</section>

<section className="w-full bg-cover bg-center py-20"
  style={{
    backgroundImage: "url('/back2.jpg')",
    backgroundRepeat: "no-repeat",
    backgroundSize: "cover",
  }}>
  <div className="grid grid-cols-1 lg:grid-cols-2 w-full items-stretch">
    <div className="w-full">
      <img
        src="/bamboo.jpg"              
        alt="review image"
        className="w-full h-[720px] object-cover"
      />
    </div>

    
    <div className="relative text-yellow-500 flex items-center">
      
      <div className="w-full max-w-3xl mx-auto px-8 flex flex-col justify-center items-center text-center">
        <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">Hit The Roads</h2>
        <p className="text-yellow-500 max-w-lg mb-8">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi et pretium nibh. Nullam eget accumsan, sagittis ligula. Aliquam erat volutpat nuncum. nec sagittis sem nibh id elit vulputate cursus a sit amet mau.
        </p>

      </div>
    </div>
  </div>
</section>

    </div>
    
  )
}

export default Home
