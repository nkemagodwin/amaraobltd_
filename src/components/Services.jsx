import React from 'react'

const services = [
  {
    icon: '🏠',
    title: 'Domestic Cleaning',
    description:
      'Complete home cleaning services with meticulous attention to every detail for a spotless living space.',
  },

  {
    icon: '🏢',
    title: 'Commercial Cleaning',
    description:
      'Professional office and commercial cleaning solutions across London, Manchester, and Birmingham.',
  },

  {
    icon: '🔬',
    title: 'Deep Cleaning',
    description:
      'Intensive top-to-bottom cleaning perfect for move-ins, move-outs, and seasonal refreshes.',
  },

  {
    icon: '🛏️',
    title: 'Airbnb Cleaning',
    description:
      'Fast turnaround cleaning services for Airbnb hosts and short-term rental properties.',
  },

  {
    icon: '🧽',
    title: 'Carpet Cleaning',
    description:
      'Advanced carpet and upholstery cleaning using eco-friendly and safe cleaning products.',
  },

  {
    icon: '🏗️',
    title: 'Post Construction',
    description:
      'Detailed cleanup after renovations and construction projects for homes and businesses.',
  },
]

export default function Service() {
  return (
    <section
      id="services"
      className="py-24 bg-linear-to-b from-gray-50 to-white"
    >
      <div className="max-w-7xl mx-auto px-5">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-[#0E65F7] font-semibold uppercase tracking-[0.3em] text-sm mb-4">
            What We Offer
          </p>

          <h2 className="text-4xl lg:text-5xl font-extrabold text-[#060256] leading-tight mb-6">
            Our Professional Cleaning Services
          </h2>

          <p className="text-gray-600 text-lg">
            Premium residential and commercial cleaning solutions tailored to
            your needs with trusted professionals and eco-friendly products.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white rounded-3xl border border-gray-100 shadow-lg p-8 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col"
            >
              {/* Icon */}
              <div className="text-6xl mb-6 transform group-hover:scale-110 transition duration-300">
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="text-2xl font-bold text-[#060256] mb-4">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-gray-500 leading-relaxed flex-1">
                {service.description}
              </p>

              {/* Link */}
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-[#0E65F7] font-semibold mt-6 hover:text-[#E6B855] transition"
              >
                Get Service
                <span className="group-hover:translate-x-1 transition-transform duration-300">
                  →
                </span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}