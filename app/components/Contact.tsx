'use client';

import Image from 'next/image';
import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="min-h-screen bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen">
        {/* Left - Image */}
        <div className="relative h-[300px] sm:h-[400px] lg:h-full w-full">
          <Image
            src="https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=1200&q=80"
            alt="Teacher teaching students in classroom"
            fill
            className="object-cover"
            unoptimized
          />
        </div>

        {/* Right - Contact Form */}
        <div className="flex flex-col justify-center px-6 sm:px-8 lg:px-12 xl:px-20 2xl:px-32 py-12 sm:py-16 lg:py-20">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-serif font-normal mb-4 sm:mb-6 leading-tight">
            Contact Us
          </h2>
          
          <p className="text-lg sm:text-xl lg:text-2xl mb-8 sm:mb-10 lg:mb-12 xl:mb-16">
            We're Here to Help
          </p>

          <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
            {/* First and Last Name */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div>
                <label htmlFor="firstName" className="block text-sm mb-2">
                  First name *
                </label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  required
                  value={formData.firstName}
                  onChange={handleChange}
                  className="w-full border-b border-gray-300 py-2 focus:border-black focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label htmlFor="lastName" className="block text-sm mb-2">
                  Last name *
                </label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  required
                  value={formData.lastName}
                  onChange={handleChange}
                  className="w-full border-b border-gray-300 py-2 focus:border-black focus:outline-none transition-colors"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm mb-2">
                Email *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full border-b border-gray-300 py-2 focus:border-black focus:outline-none transition-colors"
              />
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="phone" className="block text-sm mb-2">
                Phone
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full border-b border-gray-300 py-2 focus:border-black focus:outline-none transition-colors"
              />
            </div>

            {/* Message */}
            <div>
              <label htmlFor="message" className="block text-sm mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                className="w-full border-b border-gray-300 py-2 focus:border-black focus:outline-none transition-colors resize-none"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="border-2 border-black px-10 py-3 text-base hover:bg-black hover:text-white transition-colors duration-300 mt-4"
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
