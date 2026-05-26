import React, { useState } from 'react'
import { sendContact } from "../api/contact"

const handleSubmit = async (e) => {
  e.preventDefault()

  try {
    await sendContact(form)
    alert("Message sent successfully!")
    setForm({ name: "", email: "" })
  } catch (err) {
    alert("Failed to send message")
  }
}

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
  })

  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    setLoading(true)
    setSuccess(false)

    try {
      // simulate API call
      await new Promise((res) => setTimeout(res, 1200))

      console.log('Submitted:', form)

      setSuccess(true)
      setForm({ name: '', email: '' })
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const InputField = ({ label, name, type, value, placeholder }) => (
    <div className="mb-5">
      <label className="block font-medium text-[#060256] mb-2">
        {label}
      </label>

      <input
        type={type}
        name={name}
        required
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        className="w-full p-4 border-2 rounded-xl bg-gray-50 focus:outline-none focus:border-[#0E65F7] transition"
      />
    </div>
  )

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-5 grid lg:grid-cols-2 gap-16">

        {/* Contact Info */}
        <div>
          <h3 className="text-3xl lg:text-4xl font-bold text-[#060256] mb-8">
            Contact Information
          </h3>

          <div className="space-y-8">

            {/* Phone */}
            <div className="flex gap-5 items-start">
              <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-[#0E65F7]">
                <i className="fas fa-phone-alt"></i>
              </div>

              <div>
                <h4 className="font-bold text-[#060256]">Phone</h4>
                <p className="text-gray-600">020 7123 4567</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex gap-5 items-start">
              <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-[#0E65F7]">
                <i className="fas fa-envelope"></i>
              </div>

              <div>
                <h4 className="font-bold text-[#060256]">Email</h4>
                <p className="text-gray-600">info@amaraoblt.co.uk</p>
              </div>
            </div>

            {/* Location */}
            <div className="flex gap-5 items-start">
              <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-[#0E65F7]">
                <i className="fas fa-map-marker-alt"></i>
              </div>

              <div>
                <h4 className="font-bold text-[#060256]">Office</h4>
                <p className="text-gray-600">124 City Road, London, EC1V 2NX</p>
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white p-10 rounded-3xl shadow-2xl border border-gray-100"
        >
          <h3 className="text-2xl font-bold text-[#060256] mb-6">
            Send Us a Message
          </h3>

          {/* Inputs */}
          <InputField
            label="Full Name *"
            name="name"
            type="text"
            value={form.name}
            placeholder="Your full name"
          />

          <InputField
            label="Email *"
            name="email"
            type="email"
            value={form.email}
            placeholder="Your email address"
          />

          {/* Success Message */}
          {success && (
            <div className="mb-4 text-green-600 font-medium">
              ✔ Message sent successfully!
            </div>
          )}

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-4 rounded-xl font-bold transition flex items-center justify-center gap-2 ${
              loading
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-[#0E65F7] hover:bg-blue-700 text-white'
            }`}
          >
            {loading ? 'Sending...' : 'Send Message'}
            {!loading && <i className="fas fa-paper-plane"></i>}
          </button>
        </form>
      </div>
    </section>
  )
}