import React from 'react'
import { Link } from "react-scroll"

const quickLinks = [
  { name: 'Home', link: '#' },
  { name: 'Services', link: '#services' },
  { name: 'Pricing', link: '#pricing' },
  { name: 'Contact', link: '#contact' },
]

export default function Footer() {
  return (
    <footer className="bg-[#060256] text-white/70 pt-16 pb-10 relative">

      <div className="max-w-7xl mx-auto px-5 grid md:grid-cols-4 gap-10">

        {/* Brand */}
        <div>
          <h4 className="text-white font-bold text-xl mb-4">
            AMARAOBLTD
          </h4>

          <p className="text-sm leading-relaxed">
            Professional UK cleaning services delivering spotless results 
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-bold mb-4">
            Quick Links
          </h4>

          <ul className="space-y-3 text-sm">
            {quickLinks.map((item, index) => (
              <li key={index}>
                <a
                  href={item.link}
                  className="hover:text-[#E6B855] transition"
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div className="md:col-span-2">
          <h4 className="text-white font-bold mb-4">
            Newsletter
          </h4>

          <p className="text-sm mb-4">
            Subscribe to get updates and cleaning offers.
          </p>

          <div className="flex max-w-md">
            <input
              type="email"
              placeholder="Enter your email"
              className="p-3 rounded-l-xl bg-white/10 text-white w-full focus:outline-none"
            />

            <button className="bg-[#E6B855] px-5 rounded-r-xl text-[#060256] font-bold hover:bg-[#d4a43a] transition">
              <i className="fas fa-paper-plane"></i>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="text-center text-sm mt-12 border-t border-white/10 pt-6 px-5">
        © {new Date().getFullYear()} AMARAOBLTD. All rights reserved.
      </div>

      {/* Back to Top Button (UI only for now) */}
      <button
        className="fixed bottom-6 right-6 w-12 h-12 bg-[#E6B855] text-[#060256] rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition z-50"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
      >
        <i className="fas fa-chevron-up"></i>
      </button>
    </footer>
  )
}
