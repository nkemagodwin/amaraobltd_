import React from 'react'

const testimonials = [
  {
    name: 'Sarah J.',
    avatar: '👩',
    review:
      'AMARAOBLTD cleaned our London flat brilliantly. The team was punctual, professional, and left everything spotless.',
  },

  {
    name: 'Michael C.',
    avatar: '👨',
    review:
      'Best office cleaning service in Manchester. Reliable staff, excellent communication, and outstanding results.',
  },

  {
    name: 'Emily R.',
    avatar: '👩‍🦰',
    review:
      'Their end-of-tenancy cleaning secured our full deposit back. Highly recommended for anyone moving out.',
  },

  {
    name: 'Daniel T.',
    avatar: '🧔',
    review:
      'Fantastic deep cleaning service. Every corner of the house looked brand new after the visit.',
  },

  {
    name: 'Olivia M.',
    avatar: '👩',
    review:
      'Very professional cleaners with eco-friendly products. Great experience from start to finish.',
  },

  {
    name: 'James K.',
    avatar: '👨‍💼',
    review:
      'Our commercial office has never looked better. Consistent quality and friendly team members.',
  },
]

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-24 bg-linear-to-b from-gray-50 to-white"
    >
      <div className="max-w-7xl mx-auto px-5">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-[#0E65F7] font-semibold uppercase tracking-[0.3em] text-sm mb-4">
            UK Client Testimonials
          </p>

          <h2 className="text-4xl lg:text-5xl font-extrabold text-[#060256] leading-tight mb-6">
            What Our Clients Say
          </h2>

          <p className="text-gray-600 text-lg">
            Trusted by homeowners and businesses across the UK for reliable,
            professional, and high-quality cleaning services.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group bg-white p-8 rounded-3xl shadow-md border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >

              {/* Stars */}
              <div className="text-[#E6B855] text-xl mb-5">
                ★★★★★
              </div>

              {/* Review */}
              <p className="text-gray-600 italic leading-relaxed mb-8">
                "{testimonial.review}"
              </p>

              {/* User */}
              <div className="flex items-center gap-4">

                <div className="w-14 h-14 rounded-full bg-[#E6B855]/20 flex items-center justify-center text-2xl">
                  {testimonial.avatar}
                </div>

                <div>
                  <h4 className="font-bold text-[#060256] text-lg">
                    {testimonial.name}
                  </h4>

                  <p className="text-sm text-gray-500">
                    Verified Client
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}