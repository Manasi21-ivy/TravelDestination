import React from 'react'
import { FaPhoneAlt, FaMapMarkerAlt, FaEnvelope, FaTwitter, FaFacebookF, FaInstagram, FaTumblr, FaLinkedinIn, FaPinterestP, FaVimeoV } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* Column 1 - Logo + About + Contact */}
          <div>
            <h2 className="text-2xl mb-3" style={{ fontFamily: "'Great Vibes', cursive" }}>
              <span className="inline-block bg-yellow-400 text-black px-2 py-1 rounded">W</span>
              <span className="ml-2 text-xl align-middle">anderers</span>
            </h2>

            <p className="text-gray-400 mb-4">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam urna lacus porta, augue eget sagittis.
            </p>

            <ul className="space-y-3 text-gray-300">
              <li className="flex items-center gap-3">
                <FaPhoneAlt className="text-yellow-400" />
                <span>1-677-124-44227</span>
              </li>
              <li className="flex items-center gap-3">
                <FaMapMarkerAlt className="text-yellow-400" />
                <span>Eighth Avenue 487, New York</span>
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope className="text-yellow-400" />
                <span>wanderers@qodeinteractive.com</span>
              </li>
            </ul>
          </div>

          {/* Column 2 - Latest Posts */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Latest Posts</h3>

            <div className="space-y-6 text-gray-300">
              <article>
                <a href="#" className="block text-sm hover:underline text-white">
                  Traveling – It Leaves You Speechless, Then Turns You Into A Storyteller
                </a>
                <div className="text-xs text-gray-400 mt-1">February 21, 2018</div>
              </article>

              <article>
                <a href="#" className="block text-sm hover:underline text-white">
                  A Journey Is Always Best Measured In New Friends, Rather Than Miles
                </a>
                <div className="text-xs text-gray-400 mt-1">February 21, 2018</div>
              </article>
            </div>
          </div>

          {/* Column 3 - Twitter Feed */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Twitter Feed</h3>

            <div className="text-gray-300 space-y-3">
              <p className="text-sm">
                For all the latest news and updates, follow us on Twitter: <span className="text-yellow-400">@QodeInteractive</span>
              </p>
              <p className="text-sm text-gray-400">Feb 21, 2018 — New tour released! Check our destinations.</p>
            </div>
          </div>

          {/* Column 4 - Instagram Feed */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Instagram Feed</h3>
            <div className="flex items-center gap-3 mt-2">
              <a href="#" className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 text-gray-300"><FaTwitter /></a>
              <a href="#" className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 text-gray-300"><FaFacebookF /></a>
              <a href="#" className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 text-gray-300"><FaInstagram /></a>
              <a href="#" className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 text-gray-300"><FaTumblr /></a>
              <a href="#" className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 text-gray-300"><FaLinkedinIn /></a>
              <a href="#" className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 text-gray-300"><FaPinterestP /></a>
              <a href="#" className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 text-gray-300"><FaVimeoV /></a>
            </div>
          </div>
        </div>
      </div>

      {/* bottom copyright */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-6 text-center text-gray-400 text-sm">
          © {new Date().getFullYear()} Qode Interactive, All Rights Reserved.
        </div>
      </div>
    </footer>
  )
}

export default Footer
