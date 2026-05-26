import React, { useState } from 'react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-1000 bg-[#060256] shadow-xl transition-all duration-300 h-20 flex items-center border-b border-white/10">
      
      <div className="max-w-7xl mx-auto px-5 flex justify-between items-center w-full">

        {/* Logo */}
        <a
          href="#"
          className="text-3xl font-extrabold text-white tracking-tight no-underline"
        >
          AMARA
          <span className="text-[#E6B855]">OBLTD</span>
        </a>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex items-center gap-7 list-none font-medium text-sm uppercase tracking-wide">

          {[
            'Home',
            'About',
            'Services',
            'Pricing',
            'Testimonials',
            'Contact',
          ].map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                className="text-white/85 hover:text-[#E6B855] transition relative pb-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#E6B855] after:transition-all hover:after:w-full"
              >
                {item}
              </a>
            </li>
          ))}

          <li>
            <a
              href="#contact"
              className="bg-[#E6B855] text-[#060256] px-7 py-3 rounded-full font-bold hover:bg-[#d4a43a] transition shadow-lg hover:shadow-xl"
            >
              Get Quote
            </a>
          </li>
        </ul>

        {/* Hamburger Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-white text-3xl bg-transparent border-none"
          aria-label="Toggle Menu"
        >
          {isOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-black/50 z-999 transition-opacity duration-300 ${
          isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
        onClick={() => setIsOpen(false)}
      ></div>

      {/* Mobile Menu */}
      <div
        className={`fixed top-0 right-0 w-4/5 max-w-sm h-full bg-[#060256] shadow-2xl z-1001 transition-transform duration-300 lg:hidden flex flex-col pt-24 px-8 gap-6 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {[
          'Home',
          'About',
          'Services',
          'Pricing',
          'Testimonials',
          'Contact',
        ].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            onClick={() => setIsOpen(false)}
            className="text-white/80 hover:text-[#E6B855] text-lg transition"
          >
            {item}
          </a>
        ))}

        <a
          href="#contact"
          className="bg-[#E6B855] text-[#060256] py-3 px-8 rounded-full font-bold text-center mt-4 hover:bg-[#d4a43a] transition"
        >
          Get Quote
        </a>
      </div>
    </nav>
  )
}