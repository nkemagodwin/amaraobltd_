import React, { useEffect, useState } from 'react'

const slides = [
  {
    badge: '⭐ Trusted UK Cleaning Experts Since 2010',
    title: (
      <>
        Premium <span className="text-[#E6B855]">Cleaning</span> Services Across
        the UK
      </>
    ),
    desc: 'Experience the AMARAOBLTD difference — professional, eco-friendly cleaning that transforms homes and offices.',
    primaryBtn: 'Get Free Quote',
    secondaryBtn: 'Our Services',
    secondaryLink: '#services',
    bg: 'bg-gradient-to-r from-[#060256] via-[#1b1464] to-[#362F49]',
  },

  {
    badge: '🏠 Domestic & Commercial Specialists',
    title: (
      <>
        From <span className="text-[#E6B855]">Homes</span> to Offices — We Clean
        It All
      </>
    ),
    desc: 'Flexible scheduling tailored to your lifestyle across London, Manchester, and Birmingham.',
    primaryBtn: 'Book Now',
    secondaryBtn: 'View Pricing',
    secondaryLink: '#pricing',
    bg: 'bg-gradient-to-r from-[#1a237e] via-[#283593] to-[#3949ab]',
  },

  {
    badge: '🇬🇧 Proudly British — Nationwide',
    title: (
      <>
        Your <span className="text-[#E6B855]">Local</span> Cleaning Experts,
        UK-Wide
      </>
    ),
    desc: 'DBS-checked, fully insured, trained to highest British standards.',
    primaryBtn: 'Get Started',
    secondaryBtn: 'About Us',
    secondaryLink: '#about',
    bg: 'bg-gradient-to-r from-[#060256] via-[#4a148c] to-[#6a1b9a]',
  },
]

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0)

  // Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) =>
      prev === 0 ? slides.length - 1 : prev - 1
    )
  }

  return (
    <div>
      {/* HERO */}
      <section
        id="home"
        className="relative w-full h-[85vh] min-h-550px overflow-hidden"
      >
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-1000 flex items-center ${
              currentSlide === index
                ? 'opacity-100 z-10'
                : 'opacity-0 z-0'
            }`}
          >
            {/* Background */}
            <div className={`absolute inset-0 ${slide.bg}`}></div>

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/40"></div>

            {/* Content */}
            <div className="relative z-20 max-w-7xl mx-auto px-5 w-full">
              <div className="max-w-3xl text-white">
                <span className="inline-block bg-white/10 border border-[#E6B855]/30 text-[#E6B855] px-5 py-2 rounded-full text-sm mb-6 backdrop-blur-sm">
                  {slide.badge}
                </span>

                <h1 className="text-5xl lg:text-7xl font-extrabold leading-tight mb-6">
                  {slide.title}
                </h1>

                <p className="text-white/75 text-lg lg:text-xl mb-8 max-w-2xl">
                  {slide.desc}
                </p>

                <div className="flex flex-wrap gap-4">
                  <a
                    href="#contact"
                    className="bg-[#E6B855] text-[#060256] font-bold px-8 py-4 rounded-full hover:bg-[#d4a43a] transition shadow-lg"
                  >
                    {slide.primaryBtn}
                  </a>

                  <a
                    href={slide.secondaryLink}
                    className="border-2 border-white/40 text-white px-8 py-4 rounded-full font-semibold hover:border-[#E6B855] hover:text-[#E6B855] transition"
                  >
                    {slide.secondaryBtn}
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-sm border border-white/30 rounded-full text-white flex items-center justify-center z-30 hover:bg-[#E6B855] hover:text-[#060256] transition"
        >
          ❮
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-sm border border-white/30 rounded-full text-white flex items-center justify-center z-30 hover:bg-[#E6B855] hover:text-[#060256] transition"
        >
          ❯
        </button>

        {/* Dots */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-30">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-4 h-4 rounded-full transition-all duration-300 ${
                currentSlide === index
                  ? 'bg-[#E6B855] scale-125'
                  : 'bg-white/40'
              }`}
            ></button>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="relative z-20 -mt-16 py-10 px-5">
        <div className="max-w-6xl mx-auto bg-white shadow-2xl rounded-3xl border border-gray-100 grid grid-cols-2 md:grid-cols-4 overflow-hidden">
          {[
            ['14+', 'Years Experience'],
            ['5200+', 'Happy Clients'],
            ['150+', 'Expert Cleaners'],
            ['100%', 'Satisfaction'],
          ].map(([number, label], index) => (
            <div
              key={index}
              className="text-center px-6 py-10 border-b md:border-b-0 md:border-r last:border-r-0 border-gray-200"
            >
              <h2 className="text-4xl font-extrabold text-[#d4a43a]">
                {number}
              </h2>

              <p className="text-sm uppercase text-[#362F49] mt-3 tracking-wide">
                {label}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}