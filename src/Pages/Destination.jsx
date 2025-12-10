import React from 'react'

const Destination = () => {
  return (
    <div>
    <div
        className="pt-20 h-[80vh] bg-cover bg-center"
        style={{ backgroundImage: "url('/destiB.jpg')" }}
      >
        {/* dark overlay inside hero (it will be under the fixed navbar because navbar is fixed + high z) */}
        <div className="h-full w-full bg-black/30 flex items-center justify-center">
          <h1 style={{ fontFamily: "'Cinzel', cursive" }}className="text-6xl font-semibold text-white drop-shadow-xl px-4 text-center">
            Destination
          </h1>
        </div>
      </div>
      <section className="w-full bg-cover bg-center py-20"
  style={{
    backgroundImage: "url('/back2.jpg')",
    backgroundRepeat: "no-repeat",
    backgroundSize: "cover",
  }}>
 
  <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6 lg:grid-rows-[380px_230px]">

    {/* BIG IMAGE (left top, spans 2 columns) */}
    <div className="relative md:col-span-2 rounded-lg shadow-md">
      <img src="/africa.jpg" className="w-full h-full object-cover" />
      <div className="absolute left-6 bottom-6 text-white">
        <h3 className="text-yellow-400 italic font-bold drop-shadow">Africa</h3>
      </div>
    </div>

    {/* TALL RIGHT IMAGE (spans 2 rows) */}
    <div className="relative md:row-span-2 rounded-lg  shadow-md">
      <img src="/india.jpg" className="w-full h-full object-cover" />
      <div className="absolute left-6 bottom-6 text-white">
        <h3 className="text-yellow-400 italic font-bold drop-shadow">India</h3>
      </div>
    </div>

    {/* SMALL IMAGE 1 */}
    <div className="relative rounded-lg  shadow-md">
      <img src="/thai.jpg" className="w-full h-full object-cover" />
      <div className="absolute left-4 bottom-4 text-white">
        <p className="text-yellow-400 italic text-lg font-semibold">Thailand</p>
      </div>
    </div>

    {/* SMALL IMAGE 2 */}
    <div className="relative rounded-lg  shadow-md">
      <img src="/china.jpg" className="w-full h-full object-cover" />
      <div className="absolute left-4 bottom-4 text-white">
        <p className="text-yellow-400 italic text-lg font-semibold">China</p>
      </div>
    </div>


    <div className="relative md:row-span-2 rounded-lg shadow-md">
        <img src="/japan.jpg" alt="Bamboo forest" className="w-full h-full object-cover" />
        <div className="absolute left-6 bottom-6 text-white">
          <h3 className="text-yellow-400 italic text-lg font-semibold">Japan</h3>
        </div>
      </div>

      {/* TOP RIGHT: wide image across cols 2-3 (on md it's col-span-2) */}
      <div className="relative md:col-span-2 rounded-lg shadow-md">
        <img src="/europe.jpg" alt="Europe alley" className="w-full h-full object-cover" />
        <div className="absolute left-6 bottom-6 text-white">
          <h3 className="text-yellow-400 italic text-lg font-semibold ">Europe</h3>
        </div>
      </div>

      {/* BOTTOM RIGHT - small 1 */}
      <div className="relative rounded-lg shadow-md">
        <img src="/maxico.jpg" alt="Donkey" className="w-full h-full object-cover" />
        <div className="absolute left-4 bottom-4 text-white">
          <p className="text-yellow-400 italic text-lg font-semibold">Mexico\</p>
        </div>
      </div>

      {/* BOTTOM RIGHT - small 2 */}
      <div className="relative rounded-lg shadow-md">
        <img src="/canada.jpg" alt="Castle" className="w-full h-full object-cover" />
        <div className="absolute left-4 bottom-4 text-white">
          <p className="text-yellow-400 italic text-lg font-semibold">Canada</p>
        </div>
      </div>
  </div>
</section>
     </div> 
  )
}

export default Destination
