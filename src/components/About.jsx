import React from 'react'

const features = [
  'Licensed, Bonded & Insured',
  '100% Satisfaction Guarantee',
  'DBS Checked Staff',
  'Eco-Friendly Products',
]

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-5 grid lg:grid-cols-2 gap-16 items-center">
        
        {/* Image Section */}
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1200&auto=format&fit=crop"
            alt="Professional Cleaning Team"
            className="rounded-3xl shadow-2xl w-full h-500px object-cover"
          />

          {/* Experience Card */}
          <div className="absolute -bottom-6 -right-6 bg-[#E6B855] text-[#060256] p-6 rounded-2xl shadow-2xl text-center">
            <span className="text-5xl font-extrabold block">14+</span>

            <span className="text-sm uppercase tracking-wider font-semibold">
              Years of Excellence
            </span>
          </div>
        </div>

        {/* Content Section */}
        <div>
          <p className="text-[#0E65F7] font-semibold uppercase tracking-[0.3em] text-sm mb-4">
            About Our Company
          </p>

          <h2 className="text-4xl lg:text-5xl font-extrabold text-[#060256] leading-tight mb-6">
            The UK's Trusted Cleaning Service Provider
          </h2>

          <p className="text-gray-600 text-lg leading-relaxed mb-8">
            AMARAOBLTD has been delivering premium residential and commercial
            cleaning services across England since 2010. We combine professional
            expertise, eco-friendly solutions, and exceptional customer care to
            create cleaner, healthier spaces for homes and businesses.
          </p>

          {/* Features */}
          <div className="space-y-4 mb-10">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex items-center gap-4"
              >
                <div className="w-8 h-8 rounded-full bg-[#E6B855]/20 flex items-center justify-center text-[#E6B855] font-bold">
                  ✓
                </div>

                <span className="text-gray-700 font-medium">
                  {feature}
                </span>
              </div>
            ))}
          </div>

          {/* Button */}
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-[#E6B855] text-[#060256] font-bold px-8 py-4 rounded-full hover:bg-[#d4a43a] transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Learn More
            <span>→</span>
          </a>
        </div>
      </div>
    </section>
  )
}