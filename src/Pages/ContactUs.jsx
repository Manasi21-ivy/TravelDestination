import React from 'react'
import { useState } from 'react'

const ContactUs = () => {

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    comment: "",
  });

  // update fields
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // submit
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", form);
    alert("Form submitted!");
  };

  return (
    
      <div className="min-h-screen bg-white mt-60">
      <div className="max-w-6xl mx-auto px-6 py-16">

        {/* Heading */}
        <h1 className="text-3xl font-bold mb-10">Contact Us</h1>

        {/* 2 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

          {/* LEFT FORM */}
          <form onSubmit={handleSubmit} className="space-y-5">

            <input
              type="text"
              name="name"
              placeholder="Name*"
              value={form.name}
              onChange={handleChange}
              className="w-full bg-gray-100 p-4 rounded outline-none"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address*"
              value={form.email}
              onChange={handleChange}
              className="w-full bg-gray-100 p-4 rounded outline-none"
              required
            />

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={form.subject}
              onChange={handleChange}
              className="w-full bg-gray-100 p-4 rounded outline-none"
            />

            <textarea
              name="comment"
              placeholder="Comment"
              rows="7"
              value={form.comment}
              onChange={handleChange}
              className="w-full bg-gray-100 p-4 rounded outline-none resize-none"
            />

            <button
              type="submit"
              className="bg-yellow-400 text-white font-semibold px-8 py-3 rounded hover:bg-yellow-500"
            >
              SUBMIT
            </button>
          </form>

          {/* RIGHT INFO */}
          <div className="space-y-8">

            <div>
              <h2 className="text-xl font-semibold mb-3">Need help?</h2>
              <p className="text-gray-600">
                Feel free to contact us anytime. Our support team will respond as soon as possible.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">

              {/* LONDON */}
              <div>
                <h3 className="font-semibold mb-2">London</h3>
                <p className="text-gray-600 text-sm">
                  8 Carlton Gardens, St. James,<br />London, United Kingdom
                </p>
                <p className="text-gray-600 text-sm mt-2">Phone: +88 101 0000 000</p>
                <p className="text-gray-600 text-sm">Email: wanderers@example.com</p>
              </div>

              {/* NEW YORK */}
              <div>
                <h3 className="font-semibold mb-2">New York</h3>
                <p className="text-gray-600 text-sm">
                  487 8th Avenue, Suite 721,<br />New York NY 10010
                </p>
                <p className="text-gray-600 text-sm mt-2">Phone: +88 101 0000 000</p>
                <p className="text-gray-600 text-sm">Email: wanderers@example.com</p>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContactUs
