import React from 'react'

const plans = [
  {
    icon: '🏠',
    title: 'Basic Clean',
    price: '89',
    duration: '/visit',
    popular: false,
    buttonStyle:
      'bg-[#0E65F7] text-white hover:bg-blue-700',
    features: [
      '2 Bedrooms',
      'Kitchen Cleaning',
      'Bathroom Sanitisation',
      'Dusting & Vacuuming',
    ],
  },

  {
    icon: '🏡',
    title: 'Deep Clean',
    price: '159',
    duration: '/visit',
    popular: true,
    buttonStyle:
      'bg-[#E6B855] text-[#060256] hover:bg-[#d4a43a]',
    features: [
      '3 Bedrooms',
      'Window Cleaning',
      'Deep Sanitisation',
      'Full Property Refresh',
    ],
  },

  {
    icon: '🏢',
    title: 'Commercial',
    price: '249',
    duration: '/visit',
    popular: false,
    buttonStyle:
      'bg-[#0E65F7] text-white hover:bg-blue-700',
    features: [
      '2000 sq ft Coverage',
      'Office Sanitisation',
      'Restroom Cleaning',
      'Daily/Weekly Plans',
    ],
  },
]

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="py-24 bg-linear-to-b from-white to-gray-50"
    >
      <div className="max-w-7xl mx-auto px-5">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-[#0E65F7] font-semibold uppercase tracking-[0.3em] text-sm mb-4">
            UK Pricing Plans
          </p>

          <h2 className="text-4xl lg:text-5xl font-extrabold text-[#060256] leading-tight mb-6">
            Transparent, Affordable UK Pricing
          </h2>

          <p className="text-gray-600 text-lg">
            Flexible pricing packages designed for homes, offices, and deep
            cleaning services with no hidden costs.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-3xl p-8 border transition-all duration-300 flex flex-col hover:-translate-y-2 ${
                plan.popular
                  ? 'bg-white border-[#E6B855] shadow-2xl scale-105'
                  : 'bg-white border-gray-100 shadow-lg hover:shadow-2xl'
              }`}
            >

              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute top-5 right-5 bg-[#E6B855] text-[#060256] text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider">
                  Most Popular
                </div>
              )}

              {/* Icon */}
              <div className="text-6xl mb-6">
                {plan.icon}
              </div>

              {/* Plan Name */}
              <h3 className="text-3xl font-bold text-[#060256] mb-4">
                {plan.title}
              </h3>

              {/* Price */}
              <div className="mb-8">
                <span className="text-5xl font-extrabold text-[#0E65F7]">
                  £{plan.price}
                </span>

                <span className="text-gray-500 ml-2">
                  {plan.duration}
                </span>
              </div>

              {/* Features */}
              <ul className="space-y-4 mb-10 flex-1">
                {plan.features.map((feature, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-3 text-gray-600"
                  >
                    <div className="w-6 h-6 rounded-full bg-[#E6B855]/20 flex items-center justify-center text-[#E6B855] text-sm">
                      ✓
                    </div>

                    {feature}
                  </li>
                ))}
              </ul>

              {/* Button */}
              <a
                href="#contact"
                className={`py-4 rounded-full font-bold transition text-center shadow-lg ${plan.buttonStyle}`}
              >
                Choose Plan
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}